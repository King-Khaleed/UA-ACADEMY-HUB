import Image from "next/image";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Badge } from "../ui/badge";

const programsData = {
  nursery: {
    id: "nursery-program",
    title: "Nursery School",
    description: "Our Early Years program focuses on play-based learning, fostering creativity, social skills, and a love for discovery in a safe and nurturing environment.",
    curriculum: [
      "Language and Literacy",
      "Numeracy and Problem Solving",
      "Creative Arts and Music",
      "Physical Development",
      "Personal and Social Skills",
    ],
  },
  primary: {
    id: "primary-program",
    title: "Primary School",
    description: "We provide a robust foundation in core subjects, encouraging critical thinking and collaborative skills to prepare students for future academic challenges.",
    curriculum: [
      "Nigerian & British Curriculum",
      "Mathematics and Sciences",
      "English Language Arts",
      "Social Studies and History",
      "Information Technology",
      "French and Local Languages",
    ],
  },
  secondary: {
    id: "secondary-program",
    title: "Secondary School",
    description: "Our secondary program offers a comprehensive curriculum designed to prepare students for national (WAEC, NECO) and international (IGCSE) examinations, and for higher education worldwide.",
    curriculum: [
      "Advanced Sciences (Physics, Chemistry, Biology)",
      "Senior Mathematics and Further Mathematics",
      "Literature and Arts",
      "Economics and Business Studies",
      "Guidance and Career Counseling",
    ],
  },
};

export function ProgramsSection() {
  return (
    <section id="programs" className="bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center text-center">
            <Badge variant="outline" className="mb-4 border-primary text-primary">Academic Programs</Badge>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Tailored Education for Every Stage
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-muted-foreground md:text-xl/relaxed text-balance">
                From their first steps in learning to their leap into higher education, we provide a structured and enriching academic journey.
            </p>
        </div>
        <div className="mt-12">
          <Tabs defaultValue="nursery" className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-secondary">
              <TabsTrigger value="nursery">Nursery</TabsTrigger>
              <TabsTrigger value="primary">Primary</TabsTrigger>
              <TabsTrigger value="secondary">Secondary</TabsTrigger>
            </TabsList>
            {Object.entries(programsData).map(([key, program]) => {
              const programImage = PlaceHolderImages.find(img => img.id === program.id);
              return (
                <TabsContent key={key} value={key}>
                  <Card className="border-none shadow-none bg-transparent">
                    <CardContent className="p-0 md:p-6">
                      <div className="grid gap-8 md:grid-cols-2 md:gap-12 items-center">
                        <div className="space-y-4">
                          <h3 className="text-2xl font-bold tracking-tighter sm:text-3xl">
                            {program.title}
                          </h3>
                          <p className="text-muted-foreground">{program.description}</p>
                          <h4 className="font-bold text-lg text-primary">Core Curriculum</h4>
                          <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
                            {program.curriculum.map((item, index) => (
                              <li key={index}>{item}</li>
                            ))}
                          </ul>
                        </div>
                        {programImage && (
                            <div className="flex justify-center">
                                <Image
                                    src={programImage.imageUrl}
                                    alt={programImage.description}
                                    width={500}
                                    height={350}
                                    className="rounded-lg object-cover shadow-lg"
                                    data-ai-hint={programImage.imageHint}
                                />
                            </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              );
            })}
          </Tabs>
        </div>
      </div>
    </section>
  );
}
