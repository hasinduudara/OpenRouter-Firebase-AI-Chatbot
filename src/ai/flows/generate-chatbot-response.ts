'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating chatbot responses using the OpenRouter API.
 *
 * - generateChatbotResponse - A function that takes user input and API keys to generate a chatbot response.
 * - GenerateChatbotInput - The input type for the generateChatbotResponse function.
 * - GenerateChatbotOutput - The return type for the generateChatbotResponse function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateChatbotInputSchema = z.object({
  message: z.string().describe('The user message to send to the chatbot.'),
  openRouterApiKey: z.string().describe('The OpenRouter API key.'),
  openRouterSiteUrl: z.string().describe('The OpenRouter site URL.'),
});
export type GenerateChatbotInput = z.infer<typeof GenerateChatbotInputSchema>;

const GenerateChatbotOutputSchema = z.object({
  response: z.string().describe('The chatbot response.'),
});
export type GenerateChatbotOutput = z.infer<typeof GenerateChatbotOutputSchema>;

export async function generateChatbotResponse(input: GenerateChatbotInput): Promise<GenerateChatbotOutput> {
  return generateChatbotResponseFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateChatbotPrompt',
  input: {schema: GenerateChatbotInputSchema},
  output: {schema: GenerateChatbotOutputSchema},
  prompt: `You are a helpful AI chatbot. Respond to the user message.

User Message: {{{message}}}`,
});

const generateChatbotResponseFlow = ai.defineFlow(
  {
    name: 'generateChatbotResponseFlow',
    inputSchema: GenerateChatbotInputSchema,
    outputSchema: GenerateChatbotOutputSchema,
  },
  async input => {
    // Directly using fetch in the flow since the user request specifies
    // that the API key and code are fetched from the request itself.
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${input.openRouterApiKey}`,
        "HTTP-Referer": input.openRouterSiteUrl, // Optional. Site URL for rankings on openrouter.ai.
        "X-Title": "OpenRouter Chat", // Optional. Site title for rankings on openrouter.ai.
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        "model": "google/gemma-3n-e2b-it:free",
        "messages": [
          {
            "role": "user",
            "content": input.message
          }
        ]
      })
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    if (!data.choices || data.choices.length === 0) {
      throw new Error("No response from the chatbot.");
    }

    const chatbotResponse = data.choices[0].message.content;

    return {response: chatbotResponse};
  }
);
