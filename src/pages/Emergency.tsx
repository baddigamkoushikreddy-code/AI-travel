import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Phone, MapPin, AlertTriangle, Hospital, Shield, Flame } from "lucide-react";
import { toast } from "sonner";

const emergencyNumbers = [
  { label: "Police", number: "100", icon: Shield, color: "text-secondary" },
  { label: "Ambulance", number: "108", icon: Hospital, color: "text-primary" },
  { label: "Fire", number: "101", icon: Flame, color: "text-destructive" },
  { label: "Women Helpline", number: "1091", icon: Phone, color: "text-primary" },
  { label: "Disaster", number: "1070", icon: AlertTriangle, color: "text-amber-500" },
];

const nearbyPlaces = [
  { name: "City General Hospital", type: "Hospital", distance: "1.2 km" },
  { name: "Central Police Station", type: "Police", distance: "0.8 km" },
  { name: "District Hospital", type: "Hospital", distance: "3.5 km" },
  { name: "Traffic Police HQ", type: "Police", distance: "2.1 km" },
];

export default function Emergency() {
  const shareLocation = async () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation not supported by your browser");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        const url = `https://www.google.com/maps?q=${latitude},${longitude}`;
        if (navigator.share) {
          await navigator.share({ title: "My Location", text: "I need help! Here's my location:", url });
        } else {
          await navigator.clipboard.writeText(url);
          toast.success("Location link copied to clipboard!");
        }
      },
      () => toast.error("Unable to get your location. Please enable location access.")
    );
  };

  return (
    <main className="container py-10 max-w-4xl">
      <h1 className="text-3xl font-bold text-center mb-2">Emergency Support</h1>
      <p className="text-center text-muted-foreground mb-8">Quick access to help when you need it</p>

      {/* SOS */}
      <div className="flex flex-col items-center mb-10">
        <button
          onClick={shareLocation}
          className="h-32 w-32 rounded-full bg-destructive text-destructive-foreground text-2xl font-bold shadow-lg hover:scale-105 transition-transform flex items-center justify-center"
        >
          SOS
        </button>
        <p className="text-sm text-muted-foreground mt-3">Tap to share your live location</p>
      </div>

      {/* Emergency Numbers */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-4">Emergency Numbers</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {emergencyNumbers.map((e) => (
            <Card key={e.number} className="text-center hover:shadow-md transition-shadow">
              <CardContent className="pt-6 pb-4">
                <e.icon className={`h-8 w-8 mx-auto mb-2 ${e.color}`} />
                <p className="font-semibold text-lg">{e.number}</p>
                <p className="text-xs text-muted-foreground">{e.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Nearby */}
      <section>
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <MapPin className="h-5 w-5 text-primary" /> Nearby Help
        </h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {nearbyPlaces.map((p) => (
            <Card key={p.name}>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">{p.name}</CardTitle>
              </CardHeader>
              <CardContent className="flex justify-between text-sm text-muted-foreground">
                <span>{p.type}</span>
                <span>{p.distance}</span>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}
