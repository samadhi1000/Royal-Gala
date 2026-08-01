import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Search, X, Clock, TrendingUp, ChevronRight, Command } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// ─── Search Data ────────────────────────────────────────────────────────────

const QUICK_SEARCHES = [
  { label: 'Royal Poruwa Weddings', category: 'Weddings' },
  { label: 'Colombo Gala Dinners', category: 'Galas' },
  { label: 'Galle Fort Destination Events', category: 'Destination' },
  { label: 'Tea Estate Ceremonies', category: 'Weddings' },
  { label: 'Corporate Luxury Events', category: 'Corporate' },
  { label: 'Budget Estimator', category: 'Tools' },
];

const RECENT_SEARCHES = [
  'Shangri-La wedding packages',
  'Kandy cultural ceremony',
  'Outdoor garden gala',
];

// ─── Types ───────────────────────────────────────────────────────────────────

interface SearchResult {
  label: string;
  category: string;
}

interface HeroSearchProps {
  /** Called when a search query is submitted. */
  onSearch?: (query: string) => void;
}

// ─── HeroSearch Component ─────────────────────────────────────────────────────

export const HeroSearch: React.FC<HeroSearchProps> = ({ onSearch }) => {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [results, setResults] = useState<SearchResult[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // ── Keyboard shortcut: Ctrl+K / Cmd+K ──────────────────────────────────
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
      }
      if (e.key === 'Escape') {
        inputRef.current?.blur();
        setIsFocused(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // ── Click outside to dismiss ────────────────────────────────────────────
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // ── Live filter ──────────────────────────────────────────────────────────
  const handleChange = useCallback((value: string) => {
    setQuery(value);
    if (value.trim().length > 0) {
      const filtered = QUICK_SEARCHES.filter(item =>
        item.label.toLowerCase().includes(value.toLowerCase()) ||
        item.category.toLowerCase().includes(value.toLowerCase())
      );
      setResults(filtered);
    } else {
      setResults([]);
    }
  }, []);

  const handleSubmit = (value: string = query) => {
    if (!value.trim()) return;
    onSearch?.(value.trim());
    setIsFocused(false);
    inputRef.current?.blur();
  };

  const handleClear = () => {
    setQuery('');
    setResults([]);
    inputRef.current?.focus();
  };

  const showDropdown = isFocused;

  return (
    <div ref={containerRef} className="relative w-full max-w-2xl mx-auto">

      {/* ── Search Bar ─────────────────────────────────────────────────── */}
      <motion.div
        animate={{
          boxShadow: isFocused
            ? '0 0 0 1.5px rgba(212,175,55,0.6), 0 8px 40px -8px rgba(212,175,55,0.35), 0 2px 12px rgba(0,0,0,0.5)'
            : '0 0 0 1px rgba(212,175,55,0.18), 0 4px 24px rgba(0,0,0,0.35)',
        }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="relative flex items-center rounded-2xl overflow-hidden"
        style={{
          background: 'rgba(19, 25, 32, 0.82)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
        }}
      >
        {/* Search icon */}
        <div className="flex-shrink-0 pl-4 pr-2">
          <motion.div
            animate={{ color: isFocused ? '#D4AF37' : '#64748B' }}
            transition={{ duration: 0.2 }}
          >
            <Search className="w-5 h-5" aria-hidden="true" />
          </motion.div>
        </div>

        {/* Input */}
        <input
          ref={inputRef}
          id="hero-search-input"
          type="text"
          role="combobox"
          aria-expanded={showDropdown}
          aria-haspopup="listbox"
          aria-label="Search events, venues, and services"
          aria-autocomplete="list"
          autoComplete="off"
          spellCheck={false}
          placeholder="Search weddings, galas, venues…"
          value={query}
          onChange={e => handleChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onKeyDown={e => e.key === 'Enter' && handleSubmit()}
          className="flex-1 py-4 pr-2 bg-transparent text-slate-100 text-sm placeholder-slate-500 outline-none font-sans"
        />

        {/* Clear button — visible only when there's text */}
        <AnimatePresence>
          {query.length > 0 && (
            <motion.button
              key="clear"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.15 }}
              onClick={handleClear}
              aria-label="Clear search"
              className="flex-shrink-0 mr-2 p-1.5 rounded-full text-slate-400 hover:text-slate-200 hover:bg-white/10 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Keyboard shortcut badge — desktop only */}
        {!query && (
          <div className="hidden sm:flex flex-shrink-0 items-center gap-1 mr-3 px-2 py-1 rounded-md border border-white/10 bg-white/5">
            <Command className="w-3 h-3 text-slate-500" />
            <span className="text-xs text-slate-500 leading-none font-mono">K</span>
          </div>
        )}

        {/* Gold submit button */}
        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={() => handleSubmit()}
          aria-label="Submit search"
          className="flex-shrink-0 m-1.5 px-4 py-2.5 rounded-xl text-black font-semibold text-xs tracking-wider uppercase transition-all"
          style={{
            background: 'linear-gradient(135deg, #FFF6D5 0%, #E6C875 35%, #D4AF37 70%, #9A7B1C 100%)',
            boxShadow: '0 2px 12px rgba(212,175,55,0.25)',
          }}
        >
          <span className="hidden sm:inline">Search</span>
          <Search className="w-3.5 h-3.5 sm:hidden" aria-hidden="true" />
        </motion.button>
      </motion.div>

      {/* ── Dropdown ───────────────────────────────────────────────────── */}
      <AnimatePresence>
        {showDropdown && (
          <motion.div
            key="dropdown"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            role="listbox"
            aria-label="Search suggestions"
            className="absolute top-full left-0 right-0 mt-3 rounded-2xl overflow-hidden z-50"
            style={{
              background: 'rgba(11, 15, 20, 0.97)',
              backdropFilter: 'blur(24px)',
              WebkitBackdropFilter: 'blur(24px)',
              border: '1px solid rgba(212,175,55,0.22)',
              boxShadow: '0 24px 48px -12px rgba(0,0,0,0.75), 0 0 0 1px rgba(212,175,55,0.06)',
            }}
          >
            {/* ── Results when query entered ── */}
            {results.length > 0 ? (
              <div className="p-2">
                <SectionLabel>Results</SectionLabel>
                {results.map((item, i) => (
                  <SearchDropdownItem
                    key={i}
                    label={item.label}
                    badge={item.category}
                    icon="search"
                    onClick={() => { setQuery(item.label); handleSubmit(item.label); }}
                  />
                ))}
              </div>
            ) : query.length > 0 ? (
              /* ── No results ── */
              <div className="px-5 py-8 text-center">
                <Search className="w-8 h-8 text-slate-700 mx-auto mb-3" />
                <p className="text-sm text-slate-400">
                  No results for "<span className="text-slate-200">{query}</span>"
                </p>
                <p className="text-xs text-slate-600 mt-1">
                  Try: weddings, galas, Colombo, Galle…
                </p>
              </div>
            ) : (
              /* ── Default: recent + trending ── */
              <div className="p-2">
                {RECENT_SEARCHES.length > 0 && (
                  <>
                    <SectionLabel gold={false}>Recent</SectionLabel>
                    {RECENT_SEARCHES.map((item, i) => (
                      <SearchDropdownItem
                        key={`recent-${i}`}
                        label={item}
                        icon="clock"
                        onClick={() => { setQuery(item); handleSubmit(item); }}
                      />
                    ))}
                    {/* Gold divider */}
                    <div
                      className="my-2 mx-3"
                      style={{
                        height: 1,
                        background: 'linear-gradient(90deg, transparent 0%, rgba(212,175,55,0.25) 50%, transparent 100%)',
                      }}
                    />
                  </>
                )}

                <SectionLabel>Trending</SectionLabel>
                {QUICK_SEARCHES.map((item, i) => (
                  <SearchDropdownItem
                    key={`quick-${i}`}
                    label={item.label}
                    badge={item.category}
                    icon="trending"
                    onClick={() => { setQuery(item.label); handleSubmit(item.label); }}
                  />
                ))}
              </div>
            )}

            {/* ── Footer hint ── */}
            <div
              className="px-4 py-2.5 flex items-center justify-between"
              style={{ borderTop: '1px solid rgba(212,175,55,0.1)' }}
            >
              <span className="text-[10px] text-slate-600">
                Press{' '}
                <kbd className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-slate-500 font-mono text-[10px]">
                  ↵
                </kbd>{' '}
                to search
              </span>
              <span className="text-[10px] text-slate-600">
                <kbd className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-slate-500 font-mono text-[10px]">
                  Esc
                </kbd>{' '}
                to close
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// ─── Sub-components ───────────────────────────────────────────────────────────

const SectionLabel: React.FC<{ children: React.ReactNode; gold?: boolean }> = ({
  children,
  gold = true,
}) => (
  <p
    className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.15em]"
    style={{ color: gold ? 'rgba(212,175,55,0.6)' : '#64748B' }}
  >
    {children}
  </p>
);

interface DropdownItemProps {
  label: string;
  badge?: string;
  icon: 'search' | 'clock' | 'trending';
  onClick: () => void;
}

const SearchDropdownItem: React.FC<DropdownItemProps> = ({ label, badge, icon, onClick }) => {
  const IconComponent = icon === 'clock' ? Clock : icon === 'trending' ? TrendingUp : ChevronRight;

  return (
    <motion.button
      whileHover={{ backgroundColor: 'rgba(212,175,55,0.07)' }}
      onClick={onClick}
      role="option"
      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors group"
    >
      <span className="flex-shrink-0 p-1.5 rounded-lg bg-white/5 group-hover:bg-[#D4AF37]/10 transition-colors">
        <IconComponent className="w-3.5 h-3.5 text-slate-500 group-hover:text-[#D4AF37] transition-colors" />
      </span>

      <span className="flex-1 text-sm text-slate-300 group-hover:text-slate-100 transition-colors truncate font-sans">
        {label}
      </span>

      {badge && (
        <span
          className="flex-shrink-0 text-[10px] px-2 py-0.5 rounded-full font-medium tracking-wide"
          style={{
            background: 'rgba(212,175,55,0.12)',
            color: 'rgba(212,175,55,0.7)',
            border: '1px solid rgba(212,175,55,0.2)',
          }}
        >
          {badge}
        </span>
      )}
    </motion.button>
  );
};
