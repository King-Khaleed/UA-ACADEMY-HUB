'use server';
/**
 * @fileOverview An AI-powered inquiry routing tool.
 *
 * - routeInquiry - A function that routes inquiries based on content analysis.
 * - RouteInquiryInput - The input type for the routeInquiry function.
 * - RouteInquiryOutput - The return type for the routeInquiry function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RouteInquiryInputSchema = z.object({
  inquiryText: z
    .string()
    .describe('The text content of the inquiry submitted by the user.'),
});
export type RouteInquiryInput = z.infer<typeof RouteInquiryInputSchema>;

const RouteInquiryOutputSchema = z.object({
  requiresManualHandling: z
    .boolean()
    .describe(
      'Whether the inquiry requires manual handling by a human representative.'
    ),
  suggestedDepartment: z
    .string()
    .optional()
    .describe(
      'The department to which the inquiry should be routed, if applicable.'
    ),
  reason: z
    .string()
    .describe('The reason why the inquiry requires manual handling or not.'),
});
export type RouteInquiryOutput = z.infer<typeof RouteInquiryOutputSchema>;

export async function routeInquiry(input: RouteInquiryInput): Promise<RouteInquiryOutput> {
  return routeInquiryFlow(input);
}

const routeInquiryPrompt = ai.definePrompt({
  name: 'routeInquiryPrompt',
  input: {schema: RouteInquiryInputSchema},
  output: {schema: RouteInquiryOutputSchema},
  prompt: `You are an AI assistant designed to analyze incoming inquiries and determine if they require manual handling.

  Analyze the following inquiry:
  {{inquiryText}}

  Determine if the inquiry requires manual handling based on keywords, urgency, or the presence of sensitive information.

  If the inquiry requires manual handling, explain why in the reason field and set requiresManualHandling to true.  If it can be handled automatically, set requiresManualHandling to false, and provide a suggested department if applicable.

  {{output.schema}}
  `,
});

const routeInquiryFlow = ai.defineFlow(
  {
    name: 'routeInquiryFlow',
    inputSchema: RouteInquiryInputSchema,
    outputSchema: RouteInquiryOutputSchema,
  },
  async input => {
    const {output} = await routeInquiryPrompt(input);
    return output!;
  }
);
