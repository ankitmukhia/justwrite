import { streamText, Output } from "ai";
import { google } from "@ai-sdk/google";
import {
  aiEditSchema,
  AI_ACTION_PROMPTS,
  AIAction,
} from "@/lib/schemas/ai-edit-schema";

export const maxDuration = 30;

export async function POST(req: Request) {
  const { title, description, content, action } = await req.json();

  const actionPrompt =
    AI_ACTION_PROMPTS[action as AIAction] || AI_ACTION_PROMPTS.summarize;

  const systemPrompt = `You are a helpful writing assistant. ${actionPrompt}

You will receive the current document with title, description, and content.
You must return a JSON object with exactly three fields: title, description, and content.
All fields must be strings. The content can include markdown formatting if appropriate.

Be creative but stay aligned with the original topic and style unless specifically asked to change it.`;

  const userPrompt = `Current Document:

Title: ${title || "(No title)"}

Description: ${description || "(No description)"}

Content: ${content || "(No content)"}

Please process this document according to the given instruction and return the edited version.`;

  const result = streamText({
    model: google("gemini-2.5-flash"),
    output: Output.object({ schema: aiEditSchema }),
    system: systemPrompt,
    prompt: userPrompt,
  });

  return result.toTextStreamResponse();
}
