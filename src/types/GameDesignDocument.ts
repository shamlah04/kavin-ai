// src/types/GameDesignDocument.ts
export interface GameDesignDocument {
  /** Short title for the game */
  title: string;
  /** One‑sentence high‑level description */
  tagline: string;
  /** Genre selected (clicker, platformer, rpg, …) */
  genre: string;
  /** Core gameplay loop description */
  coreMechanics: string;
  /** List of primary assets (sprites, sounds, UI) */
  assets: string[];
  /** High‑level feature list */
  features: string[];
  /** Any special technical constraints */
  constraints?: string[];
}
