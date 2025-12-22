import { z } from "zod";

export const AI_ACTIONS = [
  "summarize",
  "fix_grammar",
  "simplify",
  "change_tone",
  "continue_writing",
  "brainstorm",
] as const;

export type AIAction = (typeof AI_ACTIONS)[number];

export const aiEditSchema = z.object({
  title: z.string().describe("The edited or generated title for the document"),
  description: z
    .string()
    .describe("The edited or generated description for the document"),
  content: z
    .string()
    .describe(
      "The edited or generated content for the document. Can include markdown formatting.",
    ),
});

export type AIEditResult = z.infer<typeof aiEditSchema>;

export const AI_ACTION_PROMPTS: Record<AIAction, string> = {
  summarize:
    "Summarize the following content. Make the title concise, the description a brief summary, and the content a condensed version preserving key points.",
  fix_grammar:
    "Fix any grammar, spelling, and punctuation errors in the following content. Keep the meaning and structure intact while improving clarity.",
  simplify:
    "Simplify the following content for easier reading. Use simpler words and shorter sentences while maintaining the core message.",
  change_tone:
    "Rewrite the following content with a more professional and formal tone. Maintain the same information but adjust the style.",
  continue_writing:
    "Continue writing the following content naturally. Expand on the existing ideas and add new relevant content that flows seamlessly.",
  brainstorm:
    "Generate creative ideas and variations based on the following content. Provide fresh perspectives and alternative approaches.",
};
