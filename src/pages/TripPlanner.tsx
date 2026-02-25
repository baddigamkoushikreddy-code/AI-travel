import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Brain, Loader2, Sparkles } from "lucide-react";

type Msg = { role: "user" | "assistant"; content: string };

const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/generate-itinerary`;

export default function TripPlanner() {
  const [destination, setDestination] = useState("");
  const [days, setDays] = useState("3");
  const [budget, setBudget] = useState("medium");
  const [travelType, setTravelType] = useState("solo");
  const [mood, setMood] = useState("adventure");
  
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!destination.trim()) return;
    setLoading(true);
    setResult("");

    const userPrompt = `Plan a ${days}-day trip to ${destination}. Budget: ${budget}. Travel type: ${travelType}. Mood: ${mood}. Include a day-wise itinerary, budget breakdown, activity suggestions, and best travel timings.`;

    try {
      const resp = await fetch(CHAT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({
          prompt: userPrompt,
        }),
      });

      if (resp.status === 429) {
        setResult("⚠️ Rate limit reached. Please try again in a moment.");
        setLoading(false);
        return;
      }
      if (resp.status === 402) {
        setResult("⚠️ AI credits exhausted. Please add credits to continue.");
        setLoading(false);
        return;
      }
      if (!resp.ok || !resp.body) throw new Error("Failed to start stream");

      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let fullText = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        let newlineIdx: number;
        while ((newlineIdx = buffer.indexOf("\n")) !== -1) {
          let line = buffer.slice(0, newlineIdx);
          buffer = buffer.slice(newlineIdx + 1);
          if (line.endsWith("\r")) line = line.slice(0, -1);
          if (line.startsWith(":") || line.trim() === "") continue;
          if (!line.startsWith("data: ")) continue;
          const jsonStr = line.slice(6).trim();
          if (jsonStr === "[DONE]") break;
          try {
            const parsed = JSON.parse(jsonStr);
            const content = parsed.choices?.[0]?.delta?.content;
            if (content) {
              fullText += content;
              setResult(fullText);
            }
          } catch {
            buffer = line + "\n" + buffer;
            break;
          }
        }
      }
    } catch (e) {
      console.error(e);
      setResult("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="container py-10 max-w-4xl">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold flex items-center justify-center gap-2">
          <Brain className="h-8 w-8 text-primary" />
          AI Trip Planner
        </h1>
        <p className="text-muted-foreground mt-2">Fill in your preferences and let AI create the perfect itinerary</p>
      </div>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="text-lg">Trip Details</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Label htmlFor="dest">Destination</Label>
            <Input id="dest" placeholder="e.g. Paris, Goa, Tokyo..." value={destination} onChange={(e) => setDestination(e.target.value)} />
          </div>
          <div>
            <Label htmlFor="days">Number of Days</Label>
            <Input id="days" type="number" min="1" max="30" value={days} onChange={(e) => setDays(e.target.value)} />
          </div>
          <div>
            <Label>Budget</Label>
            <Select value={budget} onValueChange={setBudget}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Budget / Backpacker</SelectItem>
                <SelectItem value="medium">Mid-Range</SelectItem>
                <SelectItem value="high">Luxury</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Travel Type</Label>
            <Select value={travelType} onValueChange={setTravelType}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="solo">Solo</SelectItem>
                <SelectItem value="couple">Couple</SelectItem>
                <SelectItem value="family">Family</SelectItem>
                <SelectItem value="friends">Friends</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Mood</Label>
            <Select value={mood} onValueChange={setMood}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="adventure">Adventure</SelectItem>
                <SelectItem value="relax">Relax</SelectItem>
                <SelectItem value="spiritual">Spiritual</SelectItem>
                <SelectItem value="cultural">Cultural</SelectItem>
              </SelectContent>
            </Select>
          </div>


          <div className="sm:col-span-2">
            <Button onClick={handleGenerate} disabled={loading || !destination.trim()} className="w-full" size="lg">
              {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
              {loading ? "Generating..." : "Generate Itinerary"}
            </Button>
          </div>
        </CardContent>
      </Card>

      {result && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Your Itinerary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="prose prose-sm max-w-none whitespace-pre-wrap">{result}</div>
          </CardContent>
        </Card>
      )}
    </main>
  );
}
