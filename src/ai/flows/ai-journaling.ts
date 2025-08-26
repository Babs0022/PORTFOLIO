// src/ai/flows/ai-journaling.ts
'use server';

/**
 * @fileOverview A generative AI-powered journaling tool. Allows users to create articles from minimal inputs or get topic suggestions based on trending topics.
 *
 * - generateJournalEntry - A function that generates a journal entry based on a topic and optional user input.
 * - suggestJournalTopic - A function that suggests a journal topic based on trending topics.
 * - GenerateJournalEntryInput - The input type for the generateJournalEntry function.
 * - GenerateJournalEntryOutput - The return type for the generateJournalEntry function.
 * - SuggestJournalTopicOutput - The return type for the suggestJournalTopic function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateJournalEntryInputSchema = z.object({
  topic: z.string().describe('The topic to write about.'),
  userInput: z.string().optional().describe('Optional user input to guide the journal entry.'),
});

export type GenerateJournalEntryInput = z.infer<typeof GenerateJournalEntryInputSchema>;

const GenerateJournalEntryOutputSchema = z.object({
  title: z.string().describe('The title of the journal entry.'),
  content: z.string().describe('The generated journal entry content.'),
});

export type GenerateJournalEntryOutput = z.infer<typeof GenerateJournalEntryOutputSchema>;

const SuggestJournalTopicOutputSchema = z.object({
  topic: z.string().describe('A suggested topic to write about.'),
});

export type SuggestJournalTopicOutput = z.infer<typeof SuggestJournalTopicOutputSchema>;

export async function generateJournalEntry(input: GenerateJournalEntryInput): Promise<GenerateJournalEntryOutput> {
  return generateJournalEntryFlow(input);
}

export async function suggestJournalTopic(): Promise<SuggestJournalTopicOutput> {
  return suggestJournalTopicFlow();
}

const generateJournalEntryPrompt = ai.definePrompt({
  name: 'generateJournalEntryPrompt',
  input: {schema: GenerateJournalEntryInputSchema},
  output: {schema: GenerateJournalEntryOutputSchema},
  prompt: `You are an AI-powered journal assistant. Generate a journal entry based on the given topic and user input.

  Topic: {{{topic}}}
  User Input: {{{userInput}}}

  Write a journal entry with a title and content. Be creative and engaging.
  Title:
  Content:`,
});

const generateJournalEntryFlow = ai.defineFlow(
  {
    name: 'generateJournalEntryFlow',
    inputSchema: GenerateJournalEntryInputSchema,
    outputSchema: GenerateJournalEntryOutputSchema,
  },
  async input => {
    const {output} = await generateJournalEntryPrompt(input);
    return output!;
  }
);

const suggestJournalTopicPrompt = ai.definePrompt({
  name: 'suggestJournalTopicPrompt',
  output: {schema: SuggestJournalTopicOutputSchema},
  prompt: `You are an AI-powered journal assistant. Suggest a trending topic to write about in a personal journal. Consider current events, popular interests, and thought-provoking ideas.

  Suggest a topic:
  `,
});

const suggestJournalTopicFlow = ai.defineFlow(
  {
    name: 'suggestJournalTopicFlow',
    outputSchema: SuggestJournalTopicOutputSchema,
  },
  async () => {
    const {output} = await suggestJournalTopicPrompt({});
    return output!;
  }
);
