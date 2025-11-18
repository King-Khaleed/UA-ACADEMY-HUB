import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Badge } from "@/components/ui/badge";

const testimonials = [
  {
    name: "Adebayo Okoro",
    relation: "Parent, Grade 5 & 7",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d",
    quote: "The teachers at UA Academy are truly exceptional. They are not just instructors; they are mentors who genuinely care about each child's success. My children have flourished here.",
  },
  {
    name: "Ngozi Eze",
    relation: "Parent, Grade 2",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026705d",
    quote: "We were looking for a school with strong values and a modern approach to learning. We found it at UA Academy. The emphasis on character and technology is fantastic.",
  },
  {
    name: "Chidinma Nwosu",
    relation: "Alumna, Class of 2018",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026706d",
    quote: "My time at UA Academy prepared me for university and beyond. The critical thinking skills and confidence I developed have been invaluable in my career.",
  },
  {
    name: "Tunde Adeyemi",
    relation: "Parent, Nursery 1",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026707d",
    quote: "The nurturing environment in the nursery section is wonderful. My daughter loves going to school every day, and her development has been remarkable.",
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center text-center">
          <Badge variant="outline" className="mb-4 border-primary text-primary">From Our Community</Badge>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            What Parents and Students Say
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-muted-foreground md:text-xl/relaxed text-balance">
            Hear directly from members of the UA Academy family about their experiences.
          </p>
        </div>
        <div className="mt-12">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-4">
                    <Card className="h-full flex flex-col justify-between bg-card hover:shadow-xl transition-shadow duration-300">
                      <CardHeader>
                        <p className="text-muted-foreground italic">"{testimonial.quote}"</p>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center gap-4">
                          <Avatar>
                            <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                            <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-bold">{testimonial.name}</p>
                            <p className="text-sm text-muted-foreground">{testimonial.relation}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden sm:flex" />
            <CarouselNext className="hidden sm:flex" />
          </Carousel>
        </div>
      </div>
    </section>
  );
}
