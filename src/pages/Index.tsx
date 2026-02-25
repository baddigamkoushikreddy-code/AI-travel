import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Plane, Brain, Hotel, AlertTriangle, ArrowRight, Sparkles } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI Trip Planning",
    description: "Get personalized day-wise itineraries powered by AI based on your mood, budget, and style.",
  },
  {
    icon: Hotel,
    title: "Hotels & Restaurants",
    description: "Discover top-rated stays and dining options along your travel route.",
  },
  {
    icon: Plane,
    title: "Easy Booking",
    description: "Quick links to book flights, trains, buses, and cabs from popular platforms.",
  },
  {
    icon: AlertTriangle,
    title: "Emergency Support",
    description: "Instant access to emergency numbers, nearby hospitals, and location sharing.",
  },
];

const Index = () => {
  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent to-secondary/20" />
        <div className="container relative py-24 md:py-36 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border bg-background/60 backdrop-blur px-4 py-1.5 text-sm text-muted-foreground mb-6">
            <Sparkles className="h-4 w-4 text-primary" />
            AI-Powered Travel Planning
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight max-w-3xl mx-auto leading-tight">
            Plan Your Dream Trip with{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Smart AI
            </span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto">
            Get personalized itineraries, hotel recommendations, booking links, and emergency support — all in one place.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="text-base">
              <Link to="/planner">
                Plan Your Trip <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-base">
              <Link to="/booking">Browse Bookings</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container py-20">
        <h2 className="text-3xl font-bold text-center mb-12">
          Everything You Need for{" "}
          <span className="text-primary">Smart Travel</span>
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="group rounded-2xl border bg-card p-6 hover:shadow-lg transition-all hover:-translate-y-1"
            >
              <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <f.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground">{f.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container pb-20">
        <div className="rounded-3xl bg-gradient-to-r from-primary to-secondary p-10 md:p-16 text-center text-primary-foreground">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Explore?</h2>
          <p className="text-primary-foreground/80 mb-8 max-w-lg mx-auto">
            Let AI create the perfect itinerary tailored to your preferences.
          </p>
          <Button asChild size="lg" variant="secondary" className="text-base">
            <Link to="/planner">
              Start Planning <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </main>
  );
};

export default Index;
