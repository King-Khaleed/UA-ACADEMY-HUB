import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";

const faqs = [
  {
    question: "What is the curriculum at UA Academy?",
    answer: "We offer a blend of the Nigerian and British curricula, preparing students for both national (WAEC, NECO) and international (IGCSE) examinations. Our goal is to provide a globally competitive education.",
  },
  {
    question: "What are the school hours?",
    answer: "School hours are from 8:00 AM to 3:30 PM, Monday to Friday. After-school activities and clubs run from 3:45 PM to 4:45 PM.",
  },
  {
    question: "Do you offer transportation services?",
    answer: "Yes, we have a fleet of safe and reliable school buses that cover various routes across the city. Please contact the administration office for details on routes and fees.",
  },
  {
    question: "What extracurricular activities are available?",
    answer: "We offer a wide range of activities including sports (soccer, basketball, swimming), arts (drama, music, dance), and clubs (Debate Club, STEM Club, Press Club). We believe in holistic development.",
  },
  {
    question: "How do you handle student safety and security?",
    answer: "Student safety is our top priority. Our campus is equipped with 24/7 security personnel, CCTV surveillance, and a controlled access system. We also have a well-equipped sick bay with a qualified nurse.",
  },
];

export function FaqSection() {
  return (
    <section id="faq" className="bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center text-center">
          <Badge variant="outline" className="mb-4 border-primary text-primary">Common Questions</Badge>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Frequently Asked Questions
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-muted-foreground md:text-xl/relaxed text-balance">
            Find quick answers to common inquiries about our school, admissions, and student life.
          </p>
        </div>
        <div className="mt-12 max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left font-bold text-lg hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
