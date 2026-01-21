import type { SetupSettings, WordPack, Category } from '../types/wordpack';

const SETTINGS_KEY = 'imposter_settings';
const CUSTOM_PACKS_KEY = 'imposter_custom_packs';

export function saveSettings(settings: SetupSettings): void {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (e) {
    console.error('Failed to save settings:', e);
  }
}

export function loadSettings(): SetupSettings | null {
  try {
    const stored = localStorage.getItem(SETTINGS_KEY);
    if (!stored) return null;
    return JSON.parse(stored) as SetupSettings;
  } catch (e) {
    console.error('Failed to load settings:', e);
    return null;
  }
}

export function saveCustomPacks(packs: WordPack[]): void {
  try {
    localStorage.setItem(CUSTOM_PACKS_KEY, JSON.stringify(packs));
  } catch (e) {
    console.error('Failed to save custom packs:', e);
  }
}

export function loadCustomPacks(): WordPack[] {
  try {
    const stored = localStorage.getItem(CUSTOM_PACKS_KEY);
    if (!stored) return [];
    return JSON.parse(stored) as WordPack[];
  } catch (e) {
    console.error('Failed to load custom packs:', e);
    return [];
  }
}

export function mergeCategories(defaultPack: WordPack, customPacks: WordPack[]): Category[] {
  const categories = [...defaultPack.categories];
  
  for (const pack of customPacks) {
    for (const category of pack.categories) {
      const existingIndex = categories.findIndex(c => c.id === category.id);
      if (existingIndex >= 0) {
        // Merge words and pairs, removing duplicates
        const existing = categories[existingIndex];
        existing.words = [...new Set([...existing.words, ...category.words])];
        const existingPairKeys = new Set(existing.pairs.map(p => `${p.a}|${p.b}`));
        for (const pair of category.pairs) {
          if (!existingPairKeys.has(`${pair.a}|${pair.b}`)) {
            existing.pairs.push(pair);
          }
        }
      } else {
        categories.push(category);
      }
    }
  }
  
  return categories;
}

export function exportPackToJSON(pack: WordPack): string {
  return JSON.stringify(pack, null, 2);
}

export function importPackFromJSON(json: string): WordPack | null {
  try {
    const parsed = JSON.parse(json);
    // Basic validation
    if (!parsed.packName || !Array.isArray(parsed.categories)) {
      return null;
    }
    for (const cat of parsed.categories) {
      if (!cat.id || !cat.name || !Array.isArray(cat.words) || !Array.isArray(cat.pairs)) {
        return null;
      }
    }
    return parsed as WordPack;
  } catch (e) {
    console.error('Failed to parse JSON:', e);
    return null;
  }
}
