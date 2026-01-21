import type { Category, GameMode } from '../types/wordpack';

export const MIN_PLAYERS = 3;
export const MAX_PLAYERS = 20;
export const MIN_IMPOSTER_ODDS = 0;
export const MAX_IMPOSTER_ODDS = 100;

export interface ValidationResult {
  valid: boolean;
  error?: string;
}

export function validatePlayerCount(count: number): ValidationResult {
  if (count < MIN_PLAYERS) {
    return { valid: false, error: `Need at least ${MIN_PLAYERS} players` };
  }
  if (count > MAX_PLAYERS) {
    return { valid: false, error: `Maximum ${MAX_PLAYERS} players allowed` };
  }
  return { valid: true };
}

export function validateImposterOdds(odds: number): ValidationResult {
  if (odds < MIN_IMPOSTER_ODDS || odds > MAX_IMPOSTER_ODDS) {
    return { valid: false, error: `Odds must be between ${MIN_IMPOSTER_ODDS}% and ${MAX_IMPOSTER_ODDS}%` };
  }
  return { valid: true };
}

export function validateCategory(category: Category | undefined, mode: GameMode): ValidationResult {
  if (!category) {
    return { valid: false, error: 'Please select a category' };
  }
  
  if (mode === 'no-word') {
    if (category.words.length === 0) {
      return { valid: false, error: 'Selected category has no words' };
    }
  } else {
    if (category.pairs.length === 0) {
      return { valid: false, error: 'Selected category has no word pairs' };
    }
  }
  
  return { valid: true };
}

export function validatePlayerName(name: string, existingPlayers: string[]): ValidationResult {
  const trimmed = name.trim();
  if (trimmed.length === 0) {
    return { valid: false, error: 'Name cannot be empty' };
  }
  if (trimmed.length > 20) {
    return { valid: false, error: 'Name too long (max 20 characters)' };
  }
  if (existingPlayers.includes(trimmed)) {
    return { valid: false, error: 'Name already exists' };
  }
  return { valid: true };
}

export function canStartGame(
  players: string[],
  imposterOdds: number,
  category: Category | undefined,
  mode: GameMode
): ValidationResult {
  const playerValidation = validatePlayerCount(players.length);
  if (!playerValidation.valid) return playerValidation;

  const oddsValidation = validateImposterOdds(imposterOdds);
  if (!oddsValidation.valid) return oddsValidation;

  const categoryValidation = validateCategory(category, mode);
  if (!categoryValidation.valid) return categoryValidation;

  return { valid: true };
}
