import { useEffect, useRef, useState } from 'react';
import {
  Activity,
  Bookmark,
  BookOpen,
  CalendarDays,
  Carrot,
  Check,
  ChefHat,
  Compass,
  Menu,
  Palette,
  Salad,
  Search,
  Soup,
  X,
} from 'lucide-react';
import type { ThemeId, ViewId } from '../types';

interface NavbarProps {
  activeView: ViewId;
  onSelectView: (view: ViewId) => void;
  savedCount: number;
  showSavedOnly: boolean;
  onToggleSavedView: () => void;
  theme: ThemeId;
  onSelectTheme: (theme: ThemeId) => void;
  onOpenSearch: () => void;
}

const LIGHT_THEMES: Array<{ id: ThemeId; label: string; swatch: string }> = [
  { id: 'terracotta', label: 'Warm Terracotta', swatch: '#a63a1e' },
  { id: 'sage', label: 'Matcha & Linen', swatch: '#2d6a4f' },
  { id: 'ocean', label: 'Ocean Slate', swatch: '#1b5e7a' },
  { id: 'saffron', label: 'Saffron Spice', swatch: '#8a5a00' },
  { id: 'plum', label: 'Plum & Fig', swatch: '#6f2c52' },
  { id: 'ios-light', label: 'iOS Light', swatch: '#0066cc' },
  { id: 'oneui-light', label: 'One UI Light', swatch: '#0062cc' },
];

const DARK_THEMES: Array<{ id: ThemeId; label: string; swatch: string }> = [
  { id: 'dark', label: 'Cast Iron Dark', swatch: '#171210' },
  { id: 'midnight', label: 'Midnight Herb', swatch: '#101a16' },
  { id: 'espresso', label: 'Espresso Roast', swatch: '#251d17' },
  { id: 'ios-dark', label: 'iOS Dark (OLED)', swatch: '#0a84ff' },
  { id: 'oneui-dark', label: 'One UI Dark', swatch: '#4d9bff' },
  { id: 'obsidian', label: 'Obsidian Violet', swatch: '#c4b5fd' },
];

const NAV_ITEMS: Array<{ id: ViewId; label: string; icon: typeof ChefHat }> = [
  { id: 'recipes', label: 'Home', icon: ChefHat },
  { id: 'library', label: 'Recipes', icon: BookOpen },
  { id: 'ingredients', label: 'Ingredients', icon: Carrot },
  { id: 'sauces', label: 'Sauces', icon: Soup },
  { id: 'sides', label: 'Sides', icon: Salad },
  { id: 'fitness', label: 'Fitness & Tools', icon: Activity },
  { id: 'flavor', label: 'Flavors', icon: Compass },
  { id: 'pantry', label: 'Pantry', icon: Search },
  { id: 'planner', label: 'Plan', icon: CalendarDays },
];

export function Navbar({
  activeView,
  onSelectView,
  savedCount,
  showSavedOnly,
  onToggleSavedView,
  theme,
  onSelectTheme,
  onOpenSearch,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!themeOpen) return;
    const onClickOutside = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setThemeOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setThemeOpen(false);
    };
    document.addEventListener('mousedown', onClickOutside);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      window.removeEventListener('keydown', onKey);
    };
  }, [themeOpen]);

  const handleNav = (view: ViewId) => {
    onSelectView(view);
    setMenuOpen(false);
  };

  return (
    <header className="site-header">
      <div className="container header-inner">
        <button
          type="button"
          className="brand-btn"
          onClick={() => handleNav('recipes')}
          aria-label="Hearth and Ratio home"
        >
          <span className="brand-mark">Hearth &amp; Ratio</span>
          <span className="brand-sub">Kitchen Index</span>
        </button>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              className={`nav-tab ${activeView === id && !showSavedOnly ? 'active' : ''}`}
              aria-current={activeView === id ? 'page' : undefined}
              onClick={() => handleNav(id)}
            >
              <Icon size={16} aria-hidden="true" />
              {label}
            </button>
          ))}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={onOpenSearch}
            aria-label="Search recipes and techniques"
            title="Search (Ctrl+K)"
          >
            <Search size={17} aria-hidden="true" />
            <span className="sr-only">Search</span>
          </button>

          <button
            type="button"
            className={`icon-btn ${showSavedOnly ? 'accent-outline' : ''}`}
            onClick={() => {
              onToggleSavedView();
              setMenuOpen(false);
            }}
            aria-pressed={showSavedOnly}
            aria-label={`Saved recipes (${savedCount})`}
          >
            <Bookmark size={16} aria-hidden="true" fill={showSavedOnly ? 'currentColor' : 'none'} />
            <span className="tabular">{savedCount}</span>
          </button>

          <div className="theme-select-wrap">
            <label htmlFor="header-theme-select" className="sr-only">
              Select color theme
            </label>
            <select
              id="header-theme-select"
              className="theme-select-nav"
              value={theme}
              onChange={(e) => onSelectTheme(e.target.value as ThemeId)}
            >
              <optgroup label="Light &amp; System">
                {LIGHT_THEMES.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Dark &amp; AMOLED">
                {DARK_THEMES.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </optgroup>
            </select>
          </div>

          <div className="theme-popover-wrap" ref={popoverRef} style={{ display: 'none' }}>
            <button
              type="button"
              className="icon-btn"
              onClick={() => setThemeOpen((prev) => !prev)}
              aria-expanded={themeOpen}
              aria-haspopup="menu"
              aria-label="Choose color theme"
            >
              <Palette size={17} aria-hidden="true" />
            </button>
            {themeOpen && (
              <div className="theme-popover" role="menu" aria-label="Color themes">
                <div className="theme-group-label">Light &amp; System</div>
                {LIGHT_THEMES.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    role="menuitemradio"
                    aria-checked={theme === opt.id}
                    className={`theme-option-btn ${theme === opt.id ? 'active' : ''}`}
                    onClick={() => {
                      onSelectTheme(opt.id);
                      setThemeOpen(false);
                    }}
                  >
                    <span className="theme-swatch" style={{ background: opt.swatch }} aria-hidden="true" />
                    <span style={{ flex: 1 }}>{opt.label}</span>
                    {theme === opt.id && <Check size={15} aria-hidden="true" />}
                  </button>
                ))}
                <div className="theme-group-label" style={{ marginTop: 4, borderTop: '1px solid var(--border)' }}>
                  Dark &amp; AMOLED
                </div>
                {DARK_THEMES.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    role="menuitemradio"
                    aria-checked={theme === opt.id}
                    className={`theme-option-btn ${theme === opt.id ? 'active' : ''}`}
                    onClick={() => {
                      onSelectTheme(opt.id);
                      setThemeOpen(false);
                    }}
                  >
                    <span className="theme-swatch" style={{ background: opt.swatch }} aria-hidden="true" />
                    <span style={{ flex: 1 }}>{opt.label}</span>
                    {theme === opt.id && <Check size={15} aria-hidden="true" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            className="icon-btn mobile-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <nav className={`mobile-nav-panel ${menuOpen ? 'open' : ''}`} aria-label="Mobile navigation">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            className={`nav-tab ${activeView === id ? 'active' : ''}`}
            onClick={() => handleNav(id)}
          >
            <Icon size={17} aria-hidden="true" />
            {label}
          </button>
        ))}
      </nav>
    </header>
  );
}
