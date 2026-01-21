import { useState } from 'react';
import type { Category, WordPack, WordPair } from '../types/wordpack';
import { loadCustomPacks, saveCustomPacks, importPackFromJSON, exportPackToJSON } from '../utils/storage';
import { generateId } from '../utils/random';
import defaultPack from '../wordpacks/default.json';

interface WordPackManagerProps {
  onClose: () => void;
}

type ViewMode = 'list' | 'category' | 'import' | 'export';

export function WordPackManager({ onClose }: WordPackManagerProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [customPack, setCustomPack] = useState<WordPack>({ packName: 'Custom', categories: [] });
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [importText, setImportText] = useState('');
  const [exportText, setExportText] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // New item inputs
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newWord, setNewWord] = useState('');
  const [newPairA, setNewPairA] = useState('');
  const [newPairB, setNewPairB] = useState('');

  // Load custom packs on mount using lazy initialization
  const [hasLoaded, setHasLoaded] = useState(false);
  
  if (!hasLoaded) {
    const packs = loadCustomPacks();
    if (packs.length > 0) {
      setCustomPack(packs[0]);
    }
    setHasLoaded(true);
  }

  const saveChanges = (pack: WordPack) => {
    setCustomPack(pack);
    saveCustomPacks([pack]);
  };

  // All categories (default + custom) - used for reference
  const _allCategories = [
    ...(defaultPack.categories as Category[]),
    ...customPack.categories,
  ];
  void _allCategories; // suppress unused warning

  const handleAddCategory = () => {
    if (!newCategoryName.trim()) {
      setError('Category name is required');
      return;
    }
    const id = generateId();
    const newCategory: Category = {
      id,
      name: newCategoryName.trim(),
      words: [],
      pairs: [],
    };
    saveChanges({
      ...customPack,
      categories: [...customPack.categories, newCategory],
    });
    setNewCategoryName('');
    setError(null);
    setSuccess('Category added!');
    setTimeout(() => setSuccess(null), 2000);
  };

  const handleRemoveCategory = (categoryId: string) => {
    saveChanges({
      ...customPack,
      categories: customPack.categories.filter(c => c.id !== categoryId),
    });
    if (selectedCategory?.id === categoryId) {
      setSelectedCategory(null);
      setViewMode('list');
    }
  };

  const handleAddWord = () => {
    if (!selectedCategory || !newWord.trim()) return;
    
    const updatedCategory = {
      ...selectedCategory,
      words: [...selectedCategory.words, newWord.trim()],
    };
    
    updateCategory(updatedCategory);
    setNewWord('');
  };

  const handleRemoveWord = (word: string) => {
    if (!selectedCategory) return;
    
    const updatedCategory = {
      ...selectedCategory,
      words: selectedCategory.words.filter(w => w !== word),
    };
    
    updateCategory(updatedCategory);
  };

  const handleAddPair = () => {
    if (!selectedCategory || !newPairA.trim() || !newPairB.trim()) return;
    
    const newPair: WordPair = {
      a: newPairA.trim(),
      b: newPairB.trim(),
    };
    
    const updatedCategory = {
      ...selectedCategory,
      pairs: [...selectedCategory.pairs, newPair],
    };
    
    updateCategory(updatedCategory);
    setNewPairA('');
    setNewPairB('');
  };

  const handleRemovePair = (index: number) => {
    if (!selectedCategory) return;
    
    const updatedCategory = {
      ...selectedCategory,
      pairs: selectedCategory.pairs.filter((_, i) => i !== index),
    };
    
    updateCategory(updatedCategory);
  };

  const updateCategory = (updatedCategory: Category) => {
    // Check if it's a custom category or default
    const isCustom = customPack.categories.some(c => c.id === updatedCategory.id);
    
    if (isCustom) {
      saveChanges({
        ...customPack,
        categories: customPack.categories.map(c => 
          c.id === updatedCategory.id ? updatedCategory : c
        ),
      });
    } else {
      // Create a custom copy of the default category
      saveChanges({
        ...customPack,
        categories: [...customPack.categories, updatedCategory],
      });
    }
    
    setSelectedCategory(updatedCategory);
  };

  const handleImport = () => {
    const pack = importPackFromJSON(importText);
    if (!pack) {
      setError('Invalid JSON format. Please check the schema.');
      return;
    }
    
    // Merge with existing custom pack
    const mergedCategories = [...customPack.categories];
    for (const cat of pack.categories) {
      const existingIndex = mergedCategories.findIndex(c => c.id === cat.id);
      if (existingIndex >= 0) {
        mergedCategories[existingIndex] = cat;
      } else {
        mergedCategories.push(cat);
      }
    }
    
    saveChanges({
      packName: 'Custom',
      categories: mergedCategories,
    });
    
    setError(null);
    setSuccess('Pack imported successfully!');
    setImportText('');
    setTimeout(() => {
      setSuccess(null);
      setViewMode('list');
    }, 2000);
  };

  const handleExport = () => {
    const packToExport: WordPack = {
      packName: 'Custom',
      categories: customPack.categories,
    };
    setExportText(exportPackToJSON(packToExport));
    setViewMode('export');
  };

  // List view
  if (viewMode === 'list') {
    return (
      <div className="screen bg-pattern animate-fade-in flex flex-col">
        <div className="header">
          <button className="btn btn-icon btn-ghost" onClick={onClose} aria-label="Back">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12"/>
              <polyline points="12 19 5 12 12 5"/>
            </svg>
          </button>
          <span className="header-title">Word Packs</span>
        </div>

        {/* Import/Export buttons */}
        <div className="flex gap-2 mb-4">
          <button 
            className="btn btn-secondary flex-1"
            onClick={() => setViewMode('import')}
          >
            Import
          </button>
          <button 
            className="btn btn-secondary flex-1"
            onClick={handleExport}
          >
            Export Custom
          </button>
        </div>

        {/* Add category */}
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            className="input flex-1"
            placeholder="New category name"
            value={newCategoryName}
            onChange={(e) => setNewCategoryName(e.target.value)}
          />
          <button className="btn btn-primary" onClick={handleAddCategory}>
            Add
          </button>
        </div>

        {error && (
          <p className="text-small" style={{ color: 'var(--accent-danger)', marginBottom: '12px' }}>
            {error}
          </p>
        )}
        {success && (
          <p className="text-small" style={{ color: 'var(--accent-success)', marginBottom: '12px' }}>
            {success}
          </p>
        )}

        {/* Categories list */}
        <div className="scroll-container flex-1">
          <p className="text-small text-muted mb-2">DEFAULT CATEGORIES</p>
          <div className="flex flex-col gap-2 mb-4">
            {(defaultPack.categories as Category[]).map((cat) => (
              <button
                key={cat.id}
                className="player-item"
                onClick={() => {
                  setSelectedCategory(cat);
                  setViewMode('category');
                }}
              >
                <div>
                  <span style={{ fontWeight: 500 }}>{cat.name}</span>
                  <p className="text-small text-muted">
                    {cat.words.length} words, {cat.pairs.length} pairs
                  </p>
                </div>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 18 15 12 9 6"/>
                </svg>
              </button>
            ))}
          </div>

          {customPack.categories.length > 0 && (
            <>
              <p className="text-small text-muted mb-2">CUSTOM CATEGORIES</p>
              <div className="flex flex-col gap-2">
                {customPack.categories.map((cat) => (
                  <div key={cat.id} className="player-item">
                    <button
                      className="flex-1"
                      style={{ 
                        background: 'none', 
                        border: 'none', 
                        textAlign: 'left',
                        cursor: 'pointer',
                      }}
                      onClick={() => {
                        setSelectedCategory(cat);
                        setViewMode('category');
                      }}
                    >
                      <span style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{cat.name}</span>
                      <p className="text-small text-muted">
                        {cat.words.length} words, {cat.pairs.length} pairs
                      </p>
                    </button>
                    <button
                      className="btn btn-icon btn-ghost"
                      onClick={() => handleRemoveCategory(cat.id)}
                      aria-label="Remove"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-danger)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="3 6 5 6 21 6"/>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    );
  }

  // Category detail view
  if (viewMode === 'category' && selectedCategory) {
    return (
      <div className="screen bg-pattern animate-fade-in flex flex-col">
        <div className="header">
          <button className="btn btn-icon btn-ghost" onClick={() => setViewMode('list')} aria-label="Back">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12"/>
              <polyline points="12 19 5 12 12 5"/>
            </svg>
          </button>
          <span className="header-title">{selectedCategory.name}</span>
        </div>

        <div className="scroll-container flex-1">
          {/* Words section */}
          <div className="mb-6">
            <h3 style={{ marginBottom: '12px' }}>Words ({selectedCategory.words.length})</h3>
            <div className="flex gap-2 mb-3">
              <input
                type="text"
                className="input flex-1"
                placeholder="Add word"
                value={newWord}
                onChange={(e) => setNewWord(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAddWord()}
              />
              <button className="btn btn-primary" onClick={handleAddWord}>
                Add
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {selectedCategory.words.map((word) => (
                <span 
                  key={word} 
                  className="badge"
                  style={{ 
                    background: 'var(--bg-secondary)',
                    color: 'var(--text-primary)',
                    padding: '8px 12px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                >
                  {word}
                  <button
                    onClick={() => handleRemoveWord(word)}
                    style={{ 
                      background: 'none', 
                      border: 'none', 
                      cursor: 'pointer',
                      padding: '0',
                      display: 'flex',
                    }}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="18" y1="6" x2="6" y2="18"/>
                      <line x1="6" y1="6" x2="18" y2="18"/>
                    </svg>
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Pairs section */}
          <div>
            <h3 style={{ marginBottom: '12px' }}>Pairs ({selectedCategory.pairs.length})</h3>
            <div className="flex gap-2 mb-3">
              <input
                type="text"
                className="input flex-1"
                placeholder="Word A"
                value={newPairA}
                onChange={(e) => setNewPairA(e.target.value)}
              />
              <input
                type="text"
                className="input flex-1"
                placeholder="Word B"
                value={newPairB}
                onChange={(e) => setNewPairB(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAddPair()}
              />
              <button className="btn btn-primary" onClick={handleAddPair}>
                Add
              </button>
            </div>
            <div className="flex flex-col gap-2">
              {selectedCategory.pairs.map((pair, index) => (
                <div 
                  key={index}
                  className="card"
                  style={{ padding: '12px 16px' }}
                >
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <span style={{ color: 'var(--accent-secondary)' }}>{pair.a}</span>
                      <span className="text-muted">↔</span>
                      <span style={{ color: 'var(--accent-primary)' }}>{pair.b}</span>
                    </div>
                    <button
                      className="btn btn-icon btn-ghost"
                      onClick={() => handleRemovePair(index)}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="18" y1="6" x2="6" y2="18"/>
                        <line x1="6" y1="6" x2="18" y2="18"/>
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Import view
  if (viewMode === 'import') {
    return (
      <div className="screen bg-pattern animate-fade-in flex flex-col">
        <div className="header">
          <button className="btn btn-icon btn-ghost" onClick={() => setViewMode('list')} aria-label="Back">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12"/>
              <polyline points="12 19 5 12 12 5"/>
            </svg>
          </button>
          <span className="header-title">Import Pack</span>
        </div>

        <p className="text-muted mb-4">
          Paste a word pack JSON below to import it.
        </p>

        <textarea
          className="input flex-1"
          placeholder='{"packName": "My Pack", "categories": [...]}'
          value={importText}
          onChange={(e) => setImportText(e.target.value)}
          style={{ 
            fontFamily: 'var(--font-mono)',
            fontSize: '0.875rem',
            resize: 'none',
            minHeight: '200px',
          }}
        />

        {error && (
          <p className="text-small" style={{ color: 'var(--accent-danger)', marginTop: '12px' }}>
            {error}
          </p>
        )}
        {success && (
          <p className="text-small" style={{ color: 'var(--accent-success)', marginTop: '12px' }}>
            {success}
          </p>
        )}

        <button
          className="btn btn-primary btn-large btn-full"
          onClick={handleImport}
          disabled={!importText.trim()}
          style={{ marginTop: '16px' }}
        >
          Import
        </button>
      </div>
    );
  }

  // Export view
  if (viewMode === 'export') {
    return (
      <div className="screen bg-pattern animate-fade-in flex flex-col">
        <div className="header">
          <button className="btn btn-icon btn-ghost" onClick={() => setViewMode('list')} aria-label="Back">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12"/>
              <polyline points="12 19 5 12 12 5"/>
            </svg>
          </button>
          <span className="header-title">Export Pack</span>
        </div>

        <p className="text-muted mb-4">
          Copy this JSON to share or backup your custom categories.
        </p>

        <textarea
          className="input flex-1"
          value={exportText}
          readOnly
          style={{ 
            fontFamily: 'var(--font-mono)',
            fontSize: '0.875rem',
            resize: 'none',
            minHeight: '200px',
          }}
        />

        <button
          className="btn btn-primary btn-large btn-full"
          onClick={() => {
            navigator.clipboard.writeText(exportText);
            setSuccess('Copied to clipboard!');
            setTimeout(() => setSuccess(null), 2000);
          }}
          style={{ marginTop: '16px' }}
        >
          Copy to Clipboard
        </button>

        {success && (
          <p className="text-small text-center" style={{ color: 'var(--accent-success)', marginTop: '12px' }}>
            {success}
          </p>
        )}
      </div>
    );
  }

  return null;
}
