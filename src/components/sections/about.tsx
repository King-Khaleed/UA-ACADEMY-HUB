import Image from "next/image";
import { BookOpen, Goal, Eye } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const values = [
  {
    icon: <BookOpen className="h-8 w-8 text-accent" />,
    title: "Excellence",
    description: "We are committed to the highest standards of academic achievement and personal growth.",
  },
  {
    icon: <Goal className="h-8 w-8 text-accent" />,
    title: "Integrity",
    description: "We instill strong moral principles, honesty, and respect in all our students.",
  },
  {
    icon: <Eye className="h-8 w-8 text-accent" />,
    title: "Vision",
    description: "We nurture forward-thinking leaders who will shape a better future for Nigeria and the world.",
  },
];

export function AboutSection() {
  const aboutImage = PlaceHolderImages.find(img => img.id === 'about-us-image');

  return (
    <section id="about" className="bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center text-center">
          <Badge variant="outline" className="mb-4 border-primary text-primary">About UA Academy</Badge>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            A Legacy of Learning and Leadership
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-muted-foreground md:text-xl/relaxed text-balance">
            Founded on the principles of academic rigor and character development, UA Academy has been a cornerstone of quality education in Nigeria for over two decades.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold tracking-tighter">Our Mission & History</h3>
            <p className="text-muted-foreground">
              Our mission is to provide a nurturing and challenging environment where students can reach their full potential. We aim to cultivate intellectual curiosity, critical thinking, and a love for learning that lasts a lifetime.
            </p>
            <p className="text-muted-foreground">
              Since our founding in 2001, we have grown from a small nursery school into a comprehensive institution offering world-class education from nursery to secondary levels. Our alumni are leaders in various fields, a testament to the strong foundation we provide.
            </p>
          </div>
          {aboutImage && (
            <div className="flex justify-center">
              <Image
                src={aboutImage.imageUrl}
                alt={aboutImage.description}
                width={600}
                height={400}
                className="rounded-lg object-cover shadow-lg"
                data-ai-hint={aboutImage.imageHint}
              />
            </div>
          )}
        </div>
        <div className="mt-16">
            <h3 className="text-2xl font-bold tracking-tighter text-center mb-8">Our Core Values</h3>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value) => (
                <Card key={value.title} className="text-center bg-card hover:shadow-xl transition-shadow duration-300">
                <CardHeader>
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
                    {value.icon}
                    </div>
                    <CardTitle className="text-xl font-headline">{value.title}</CardTitle>
                    <CardDescription className="text-base text-muted-foreground">{value.description}</CardDescription>
                </CardHeader>
                </Card>
            ))}
            </div>
        </div>
      </div>
    </section>
  );
}
