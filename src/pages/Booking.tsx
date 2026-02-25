import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plane, Train, Bus, Car, ExternalLink } from "lucide-react";

const sections = [
  {
    title: "Flights",
    icon: Plane,
    links: [
      { name: "MakeMyTrip", url: "https://www.makemytrip.com/flights/" },
      { name: "Skyscanner", url: "https://www.skyscanner.co.in/" },
      { name: "Google Flights", url: "https://www.google.com/travel/flights" },
    ],
  },
  {
    title: "Trains",
    icon: Train,
    links: [
      { name: "IRCTC", url: "https://www.irctc.co.in/" },
      { name: "Trainman", url: "https://www.trainman.in/" },
      { name: "ConfirmTkt", url: "https://www.confirmtkt.com/" },
    ],
  },
  {
    title: "Buses",
    icon: Bus,
    links: [
      { name: "RedBus", url: "https://www.redbus.in/" },
      { name: "AbhiBus", url: "https://www.abhibus.com/" },
      { name: "MakeMyTrip Bus", url: "https://www.makemytrip.com/bus-tickets/" },
    ],
  },
  {
    title: "Cabs",
    icon: Car,
    links: [
      { name: "Uber", url: "https://www.uber.com/" },
      { name: "Ola", url: "https://www.olacabs.com/" },
      { name: "Savaari", url: "https://www.savaari.com/" },
    ],
  },
];

export default function Booking() {
  return (
    <main className="container py-10 max-w-5xl">
      <h1 className="text-3xl font-bold text-center mb-2">Book Your Travel</h1>
      <p className="text-center text-muted-foreground mb-10">
        Quick links to popular booking platforms
      </p>
      <div className="grid sm:grid-cols-2 gap-6">
        {sections.map((s) => (
          <Card key={s.title} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <s.icon className="h-5 w-5 text-primary" /> {s.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
              {s.links.map((l) => (
                <Button key={l.name} variant="outline" className="justify-between" asChild>
                  <a href={l.url} target="_blank" rel="noopener noreferrer">
                    {l.name} <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </Button>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>
    </main>
  );
}
