"use server";

import { routeInquiry, RouteInquiryOutput } from "@/ai/flows/route-inquiries-with-ai";
import { z } from "zod";

const inquirySchema = z.string().min(10, "Inquiry text is too short.");

export async function submitInquiry(inquiryText: string): Promise<RouteInquiryOutput> {
  try {
    const validatedInquiry = inquirySchema.parse(inquiryText);

    const result = await routeInquiry({ inquiryText: validatedInquiry });

    if (!result) {
        throw new Error("AI processing failed to return a result.");
    }

    return result;
  } catch (error) {
    console.error("Error in submitInquiry server action:", error);
    if (error instanceof z.ZodError) {
      throw new Error("Invalid inquiry data provided.");
    }
    // Re-throw a generic error to the client to avoid leaking implementation details
    throw new Error("An unexpected error occurred while processing your request.");
  }
}
