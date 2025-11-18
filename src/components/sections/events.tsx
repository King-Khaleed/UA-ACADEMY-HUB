import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Calendar } from "lucide-react";
import Link from "next/link";
import { Button } from "../ui/button";

const events = [
  {
    id: "event-1",
    title: "Annual Inter-House Sports Competition",
    date: "March 15, 2024",
    description: "A day of thrilling athletic competition, teamwork, and house spirit. Parents are welcome to cheer!",
    imageId: "gallery-1",
  },
  {
    id: "event-2",
    title: "Science and Technology Fair",
    date: "April 22, 2024",
    description: "Our students showcase their innovative projects and scientific discoveries. A glimpse into the future!",
    imageId: "secondary-program",
  },
  {
    id: "event-3",
    title: "Cultural Day Celebration",
    date: "May 5, 2024",
    description: "A vibrant celebration of Nigeria's rich cultural diversity through music, dance, and drama.",
    imageId: "gallery-3",
  },
];

export function EventsSection() {
  return (
    <section id="events" className="bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center text-center">
          <Badge variant="outline" className="mb-4 border-primary text-primary">News & Events</Badge>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Stay Updated with School Life
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-muted-foreground md:text-xl/relaxed text-balance">
            Keep track of our upcoming events, important announcements, and celebrate our community's achievements.
          </p>
        </div>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => {
            const eventImage = PlaceHolderImages.find(img => img.id === event.imageId);
            return (
              <Card key={event.id} className="bg-card flex flex-col overflow-hidden hover:shadow-xl transition-shadow duration-300">
                {eventImage && (
                  <Image
                    src={eventImage.imageUrl}
                    alt={event.title}
                    width={400}
                    height={250}
                    className="w-full h-48 object-cover"
                    data-ai-hint={eventImage.imageHint}
                  />
                )}
                <CardHeader>
                  <CardTitle className="text-xl font-headline">{event.title}</CardTitle>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground pt-2">
                    <Calendar className="h-4 w-4" />
                    <span>{event.date}</span>
                  </div>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground text-sm">{event.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
        <div className="mt-12 text-center">
            <Button size="lg" variant="outline">
                <Link href="#">View All News</Link>
            </Button>
        </div>
      </div>
    </section>
  );
}
