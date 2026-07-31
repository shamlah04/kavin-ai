// src/agents/AgentBase.ts
import { OpenAI } from "openai";
import type { ChatCompletionMessage } from "openai/resources/chat/completions";

/**
 * Minimal base class for all GameForge AI agents.
 *
 * - Holds a system prompt that defines the agent’s role.
 * - Provides `requestJson<T>` to ask the LLM for a typed JSON response.
 * - Handles OpenAI client instantiation using the `OPENAI_API_KEY` env var.
 */
export abstract class AgentBase<I, O> {
  /** Human‑readable name – override in subclasses */
  abstract name: string;

  /** System prompt that shapes the LLM behavior */
  protected systemPrompt: string;

  /** OpenAI client (singleton) */
  protected static openai: OpenAI | null = null;

  constructor(systemPrompt: string) {
    this.systemPrompt = systemPrompt;

    if (!AgentBase.openai) {
      const apiKey = process.env.OPENAI_API_KEY;
      if (!apiKey) {
        throw new Error(
          "OPENAI_API_KEY is required – set it in Vercel Environment Variables."
        );
      }
      AgentBase.openai = new OpenAI({ apiKey });
    }
  }

  /** Core method that subclasses implement */
  protected abstract process(input: I): Promise<O>;

  /** Public entry point – runs the agent */
  public async run(input: I): Promise<O> {
    return await this.process(input);
  }

  /**
   * Ask the LLM for a JSON object that conforms to typename `T`.
   *
   * @param userPrompt Additional context for the model.
   */
  protected async requestJson<T>(userPrompt: string): Promise<T> {
    if (!AgentBase.openai) {
      throw new Error("OpenAI client not initialized");
    }

    const messages: ChatCompletionMessage[] = [
      { role: "system", content: this.systemPrompt },
      { role: "user", content: userPrompt },
    ];

    const completion = await AgentBase.openai.chat.completions.create({
      model: "gpt-4o-mini", // fast and sufficient for docs generation
      messages,
      temperature: 0,
      response_format: { type: "json_object" },
    });

    try {
      return JSON.parse(completion.choices[0].message.content ?? "{}") as T;
    } catch (e) {
      throw new Error(
        `Failed to parse JSON from LLM response: ${(e as Error).message}`
      );
    }
  }
}
