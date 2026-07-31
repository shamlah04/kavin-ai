// src/types/GameRequest.ts
export interface GameRequest {
  /**
   * The natural language description of the desired game, e.g. "Create a basketball clicker".
   */
  description: string;
  /**
   * Optional genre hint to help the planner (clicker, platformer, rpg, ...).
   */
  genreHint?: string;
  /**
   * Additional parameters supplied by the user (e.g., difficulty, target platform).
   */
  options?: Record<string, unknown>;
}
