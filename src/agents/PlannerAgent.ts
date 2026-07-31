// src/agents/PlannerAgent.ts
import { AgentBase } from "./AgentBase";
import { GameRequest } from "../types/GameRequest";
import { GameDesignDocument } from "../types/GameDesignDocument";

/**
 * PlannerAgent is responsible for turning a free‑form user description into a
 * structured Game Design Document (GDD). It follows the contract defined by
 * `AgentBase` and returns a typed `GameDesignDocument`.
 */
export class PlannerAgent extends AgentBase<GameRequest, GameDesignDocument> {
  name = "PlannerAgent";

  constructor() {
    super(
      `You are the Planner Agent for GameForge AI.
You receive a user request describing a desired game.
Your job is to produce a **JSON** Game Design Document that matches the
${"GameDesignDocument"} interface.
Only output the JSON object, no extra text.
Include:
- title, tagline, genre, coreMechanics, assets, features, and optional constraints.
If you are unsure about a field, provide a sensible default and note it in the constraints.
`
    );
  }

  protected async process(input: GameRequest): Promise<GameDesignDocument> {
    const userPrompt = `User description: "${input.description}"`;
    const gdd = await this.requestJson<GameDesignDocument>(userPrompt);
    return gdd;
  }
}
