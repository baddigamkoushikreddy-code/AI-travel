import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, ExternalLink, Hotel, UtensilsCrossed } from "lucide-react";

const hotels = [
  { name: "Grand Hyatt", location: "Mumbai", rating: 4.5, price: "₹8,000/night", type: "hotel", link: "https://www.makemytrip.com" },
  { name: "Taj Palace", location: "Delhi", rating: 4.8, price: "₹12,000/night", type: "hotel", link: "https://www.makemytrip.com" },
  { name: "The Oberoi", location: "Bangalore", rating: 4.7, price: "₹10,000/night", type: "hotel", link: "https://www.booking.com" },
  { name: "ITC Maratha", location: "Mumbai", rating: 4.6, price: "₹9,500/night", type: "hotel", link: "https://www.goibibo.com" },
];

const restaurants = [
  { name: "Bukhara", location: "Delhi", rating: 4.9, price: "₹2,500/person", type: "restaurant", link: "https://www.zomato.com" },
  { name: "Trishna", location: "Mumbai", rating: 4.6, price: "₹1,500/person", type: "restaurant", link: "https://www.zomato.com" },
  { name: "Karavalli", location: "Bangalore", rating: 4.7, price: "₹1,800/person", type: "restaurant", link: "https://www.swiggy.com" },
  { name: "Peter Cat", location: "Kolkata", rating: 4.5, price: "₹800/person", type: "restaurant", link: "https://www.zomato.com" },
];

function PlaceCard({ item }: { item: typeof hotels[0] }) {
  return (
    <Card className="hover:shadow-lg transition-all hover:-translate-y-1">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <CardTitle className="text-base">{item.name}</CardTitle>
          <span className="flex items-center gap-1 text-sm text-amber-500">
            <Star className="h-3.5 w-3.5 fill-current" /> {item.rating}
          </span>
        </div>
        <p className="text-sm text-muted-foreground">{item.location}</p>
      </CardHeader>
      <CardContent className="flex items-center justify-between">
        <span className="font-semibold text-primary">{item.price}</span>
        <Button variant="outline" size="sm" asChild>
          <a href={item.link} target="_blank" rel="noopener noreferrer">
            Book <ExternalLink className="ml-1 h-3 w-3" />
          </a>
        </Button>
      </CardContent>
    </Card>
  );
}

export default function Hotels() {
  return (
    <main className="container py-10 max-w-5xl">
      <h1 className="text-3xl font-bold text-center mb-2">Hotels & Restaurants</h1>
      <p className="text-center text-muted-foreground mb-10">Top-rated stays and dining options</p>

      <section className="mb-12">
        <h2 className="text-xl font-semibold flex items-center gap-2 mb-4">
          <Hotel className="h-5 w-5 text-primary" /> Recommended Hotels
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {hotels.map((h) => <PlaceCard key={h.name} item={h} />)}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold flex items-center gap-2 mb-4">
          <UtensilsCrossed className="h-5 w-5 text-secondary" /> Popular Restaurants
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {restaurants.map((r) => <PlaceCard key={r.name} item={r} />)}
        </div>
      </section>
    </main>
  );
}
