'use server';
/**
 * @fileOverview An AI agent for analyzing rural property legal documents.
 *
 * - analyzeRuralPropertyTitles - A function that handles the analysis of rural property titles.
 * - AnalyzeRuralPropertyTitlesInput - The input type for the analyzeRuralPropertyTitles function.
 * - AnalyzeRuralPropertyTitlesOutput - The return type for the analyzeRuralPropertyTitles function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeRuralPropertyTitlesInputSchema = z.object({
  documentContent: z
    .string()
    .describe('The full text content of the rural property legal document.'),
});
export type AnalyzeRuralPropertyTitlesInput = z.infer<
  typeof AnalyzeRuralPropertyTitlesInputSchema
>;

const AnalyzeRuralPropertyTitlesOutputSchema = z.object({
  summary: z
    .string()
    .describe('A high-level summary of the document analysis results.'),
  complianceStatus: z
    .enum(['HIGH_COMPLIANCE', 'MODERATE_RISK', 'HIGH_RISK', 'UNCLEAR'])
    .describe('An overall assessment of the document\'s legal compliance status.'),
  legalGaps: z
    .array(z.string())
    .describe('A list of identified potential legal gaps in the document.'),
  inconsistencies: z
    .array(z.string())
    .describe('A list of identified inconsistencies within the document.'),
  governanceRisks: z
    .array(z.string())
    .describe('A list of identified governance risks related to the property.'),
  areasForAttention: z
    .array(z.string())
    .describe('Specific areas or clauses in the document that require further human attention and review.'),
});
export type AnalyzeRuralPropertyTitlesOutput = z.infer<
  typeof AnalyzeRuralPropertyTitlesOutputSchema
>;

export async function analyzeRuralPropertyTitles(
  input: AnalyzeRuralPropertyTitlesInput
): Promise<AnalyzeRuralPropertyTitlesOutput> {
  return analyzeRuralPropertyTitlesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeRuralPropertyTitlesPrompt',
  input: {schema: AnalyzeRuralPropertyTitlesInputSchema},
  output: {schema: AnalyzeRuralPropertyTitlesOutputSchema},
  prompt: `You are an expert legal analyst specializing in rural property law and governance.
Your task is to meticulously review the provided rural property legal document and identify any potential legal gaps, inconsistencies, governance risks, and areas that require further attention from a human auditor.

Provide a comprehensive analysis structured according to the output schema. Ensure all identified issues are clearly articulated.

Legal Document Content:
{{documentContent}}
`,
});

const analyzeRuralPropertyTitlesFlow = ai.defineFlow(
  {
    name: 'analyzeRuralPropertyTitlesFlow',
    inputSchema: AnalyzeRuralPropertyTitlesInputSchema,
    outputSchema: AnalyzeRuralPropertyTitlesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error('Failed to analyze rural property titles: No output received from AI model.');
    }
    return output;
  }
);
