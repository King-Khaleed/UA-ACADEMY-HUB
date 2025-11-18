import { GraduationCap, Users, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Badge } from "../ui/badge";

const admissionSteps = [
  {
    step: 1,
    icon: <GraduationCap className="h-8 w-8 text-accent" />,
    title: "Submit an Inquiry",
    description: "Fill out our contact form to express your interest and receive our detailed admissions packet with all necessary information.",
  },
  {
    step: 2,
    icon: <Users className="h-8 w-8 text-accent" />,
    title: "School Tour & Interview",
    description: "Schedule a visit to our campus to meet our staff, see our facilities, and have a friendly interview with the prospective student and parents.",
  },
  {
    step: 3,
    icon: <CheckCircle className="h-8 w-8 text-accent" />,
    title: "Offer & Enrollment",
    description: "Upon successful review and interview, an offer of admission will be extended. Complete the enrollment process to secure your place.",
  },
];

export function AdmissionsSection() {
  return (
    <section id="admissions" className="bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center text-center">
          <Badge variant="outline" className="mb-4 border-primary text-primary">Admissions</Badge>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Join the UA Academy Family
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-muted-foreground md:text-xl/relaxed text-balance">
            Our admission process is designed to be simple and transparent. Follow these steps to begin your journey with us.
          </p>
        </div>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {admissionSteps.map((step) => (
            <Card key={step.step} className="bg-card text-center hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
                  {step.icon}
                  <span className="absolute -top-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-accent text-accent-foreground font-bold text-sm">
                    {step.step}
                  </span>
                </div>
                <CardTitle className="text-xl font-headline">{step.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base text-muted-foreground">{step.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
            <Link href="/contact">
              Start Your Application
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
