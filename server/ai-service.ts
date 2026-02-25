import Anthropic from "@anthropic-ai/sdk";
import { SYSTEM_PROMPT, SECTION_CONTEXT } from "./prompts/system-prompt";

let client: Anthropic | null = null;

function getClient(): Anthropic {
  if (!client) {
    const apiKey =
      process.env.AI_INTEGRATIONS_ANTHROPIC_API_KEY ||
      process.env.ANTHROPIC_API_KEY;
    const baseURL = process.env.AI_INTEGRATIONS_ANTHROPIC_BASE_URL;

    if (!apiKey) {
      throw new Error(
        "No Anthropic API key found. Set ANTHROPIC_API_KEY or AI_INTEGRATIONS_ANTHROPIC_API_KEY."
      );
    }

    client = new Anthropic({
      apiKey,
      ...(baseURL ? { baseURL } : {}),
    });
  }
  return client;
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export async function streamChatResponse(
  section: string,
  messages: ChatMessage[],
  currentAnswers: Record<string, any>,
  onChunk: (text: string) => void
): Promise<string> {
  const anthropic = getClient();
  const sectionContext = SECTION_CONTEXT[section] || "";

  const systemPrompt = `${SYSTEM_PROMPT}

## Current Section: ${section}
${sectionContext}

## Answers Gathered So Far
${JSON.stringify(currentAnswers, null, 2)}

Use the answers above to provide contextually relevant guidance. Reference specific answers when helpful.`;

  const stream = anthropic.messages.stream({
    model: "claude-sonnet-4-5-20250514",
    max_tokens: 1024,
    system: systemPrompt,
    messages: messages.map((m) => ({
      role: m.role,
      content: m.content,
    })),
  });

  let fullResponse = "";

  stream.on("text", (text) => {
    fullResponse += text;
    onChunk(text);
  });

  await stream.finalMessage();
  return fullResponse;
}

export async function generateSectionSummary(
  section: string,
  answers: Record<string, any>
): Promise<string> {
  const anthropic = getClient();
  const sectionContext = SECTION_CONTEXT[section] || "";

  const response = await anthropic.messages.create({
    model: "claude-sonnet-4-5-20250514",
    max_tokens: 512,
    system: `${SYSTEM_PROMPT}

## Task: Generate Section Summary
Write a 2-3 sentence summary of the answers gathered for this section. Hemingway voice. Highlight any notable choices or potential concerns.

## Section: ${section}
${sectionContext}`,
    messages: [
      {
        role: "user",
        content: `Here are the answers for this section:\n\n${JSON.stringify(answers, null, 2)}\n\nSummarize what was decided.`,
      },
    ],
  });

  const block = response.content[0];
  return block.type === "text" ? block.text : "";
}

export async function generateSmartSuggestion(
  section: string,
  questionId: string,
  questionLabel: string,
  questionDescription: string,
  currentAnswers: Record<string, any>
): Promise<string> {
  const anthropic = getClient();

  const response = await anthropic.messages.create({
    model: "claude-sonnet-4-5-20250514",
    max_tokens: 256,
    system: `${SYSTEM_PROMPT}

## Task: Suggest an Answer
Given the question and existing context, suggest a specific answer. Be concise. One sentence explaining why.`,
    messages: [
      {
        role: "user",
        content: `Question: ${questionLabel}\nDescription: ${questionDescription}\nSection: ${section}\nExisting answers: ${JSON.stringify(currentAnswers, null, 2)}\n\nWhat would you suggest?`,
      },
    ],
  });

  const block = response.content[0];
  return block.type === "text" ? block.text : "";
}
