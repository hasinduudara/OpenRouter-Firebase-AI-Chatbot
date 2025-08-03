"use server";

import { generateChatbotResponse } from "@/ai/flows/generate-chatbot-response";
import { z } from "zod";

const inputSchema = z.object({
  openRouterApiKey: z.string(),
  openRouterSiteUrl: z.string().url(),
  message: z.string(),
});

export async function sendMessageAction(input: z.infer<typeof inputSchema>): Promise<{ success: boolean; response: string; error?: undefined } | { success: false; error: string; response?: undefined }> {
  
  const validatedInput = inputSchema.safeParse(input);

  if (!validatedInput.success) {
    return { success: false, error: "Invalid input." };
  }

  try {
    const result = await generateChatbotResponse(validatedInput.data);
    return { success: true, response: result.response };
  } catch (e: any) {
    console.error(e);
    const errorMessage = e instanceof Error ? e.message : "An unexpected error occurred.";
    return { success: false, error: errorMessage };
  }
}
