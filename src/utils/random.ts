import type { WordPair } from '../types/wordpack';

/**
 * Generate a cryptographically secure random integer from 0 to max-1
 */
export function secureRandom(max: number): number {
  if (max <= 0) return 0;
  const array = new Uint32Array(1);
  crypto.getRandomValues(array);
  return array[0] % max;
}

/**
 * Fisher-Yates shuffle using secure random
 */
export function shuffleArray<T>(arr: T[]): T[] {
  const result = [...arr];
  for (let i = result.length - 1; i > 0; i--) {
    const j = secureRandom(i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * Pick imposters based on probability (0-100%)
 * Each player has the given percentage chance of being an imposter
 * Can result in 0 imposters or all imposters
 */
export function pickImpostersByOdds(players: string[], oddsPercent: number): Set<string> {
  const imposters = new Set<string>();
  for (const player of players) {
    const roll = secureRandom(100);
    if (roll < oddsPercent) {
      imposters.add(player);
    }
  }
  return imposters;
}

/**
 * Pick a random word from the list
 */
export function pickWord(words: string[]): string {
  if (words.length === 0) return '';
  return words[secureRandom(words.length)];
}

/**
 * Pick a random pair from the list
 */
export function pickPair(pairs: WordPair[]): WordPair {
  if (pairs.length === 0) return { a: '', b: '' };
  return pairs[secureRandom(pairs.length)];
}

/**
 * Generate a unique ID
 */
export function generateId(): string {
  const array = new Uint32Array(2);
  crypto.getRandomValues(array);
  return array[0].toString(36) + array[1].toString(36);
}
