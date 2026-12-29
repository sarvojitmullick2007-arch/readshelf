import { useEffect, useRef, useState } from 'react';
import { BookOpen, ChevronDown, Heart, Menu, Moon, Search, ShoppingBag, Sun, UserRound, X } from 'lucide-react';
import '../styles/storefront.css';

const sections = [
  ['catalog', 'Full catalogue'],
  ['bestsellers', 'Literary Essentials'],
  ['collections', 'Collections'],
  ['recent', 'New arrivals'],
  ['about', 'Why ReadShelf?'],
];

export default function Navbar({
  darkMode, setDarkMode, cartCount = 0, wishlistCount = 0,
  onOpenCart, onOpenWishlist, onOpenSellModal, onOpenAuthModal,
  currentUser, onLogout, onNavigateSection, searchQuery, setSearchQuery,
  onSearchSubmit, books = [], categories = [], selectedCategory, onSelectCategory,
}) {
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const [suggesting, setSuggesting] = useState(false);
  const search = useRef(null);
  const query = searchQuery.trim().toLowerCase();
  const matches = query ? books.filter(book =>
    [book.title, book.author, book.genre].some(field => field?.toLowerCase().includes(query))
  ).slice(0, 4) : [];
  const showMatches = suggesting && matches.length > 0;

  function searchKeys(event) {
    if (event.key === 'Escape' && showMatches) {
      event.preventDefault();
      search.current.focus();
      setSuggesting(false);
    }
    if (!matches.length || !['ArrowDown', 'ArrowUp'].includes(event.key)) return;
    event.preventDefault();
    setSuggesting(true);
    const choices = [search.current, ...event.currentTarget.querySelectorAll('.search-matches button')];
    const step = event.key === 'ArrowDown' ? 1 : -1;
    const next = (choices.indexOf(event.target) + step + choices.length) % choices.length;
    requestAnimationFrame(() => choices[next].focus());
  }

  const browse = useRef(null);
  const trigger = useRef(null);

  useEffect(() => {
    function syncHeader() {
      if (window.scrollY > 48) setCompact(true);
      else if (window.scrollY < 16) setCompact(false);
    }
    syncHeader();
    window.addEventListener('scroll', syncHeader, { passive: true });
    return () => window.removeEventListener('scroll', syncHeader);
  }, []);

  useEffect(() => {
    if (!open) return;
    function dismiss(event) {
      if (!browse.current?.contains(event.target)) setOpen(false);
    }
    document.addEventListener('pointerdown', dismiss);
    return () => document.removeEventListener('pointerdown', dismiss);
  }, [open]);

  const account = (
    <button className="shop-account" onClick={() => currentUser ? onLogout() : onOpenAuthModal('login')}>
      <UserRound size={18} />
      {currentUser ? 'Sign out' : 'Sign in'}
    </button>
  );

  return (
    <header className={compact ? 'shop-header is-compact' : 'shop-header'}>
      <nav className="shop-bar" aria-label="Main">
        <button className="shop-logo" onClick={() => onNavigateSection('home')} aria-label="ReadShelf home">
          <BookOpen size={30} aria-hidden="true" />ReadShelf
        </button>
        <div className="shop-browse" ref={browse}
          onBlur={event => {
            if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
          }}
          onKeyDown={event => {
            if (open && event.key === 'Escape') {
              setOpen(false);
              trigger.current.focus();
            }
          }}>
          <button ref={trigger} aria-expanded={open} aria-controls="shop-menu"
            aria-label="Browse" onClick={() => setOpen(!open)}>
            <span className="shop-desktop">Browse <ChevronDown size={15} /></span>
            <span className="shop-mobile">{open ? <X /> : <Menu />}</span>
          </button>
          <div id="shop-menu" inert={!open} aria-hidden={!open} onClick={() => setOpen(false)}>
            <div className="shop-mobile">
              {account}
              <button onClick={onOpenSellModal}>Sell a book</button>
            </div>
            {sections.map(([id, label]) => (
              <button key={id} onClick={() => onNavigateSection(id)}>{label}</button>
            ))}
            <strong>Genres</strong>
            {categories.map(({ slug, name }) => (
              <button key={slug} aria-pressed={slug === selectedCategory}
                onClick={() => onSelectCategory(slug)}>{name}</button>
            ))}
          </div>
        </div>
        <button className="shop-desktop" onClick={onOpenSellModal}>Sell a book</button>
        <form className="shop-search" role="search" onKeyDown={searchKeys}
          onBlur={event => {
            if (!event.currentTarget.contains(event.relatedTarget)) setSuggesting(false);
          }}
          onSubmit={event => {
          event.preventDefault();
          setSuggesting(false);
          onSearchSubmit();
        }}>
          <button aria-label="Search"><Search size={18} /></button>
          <input ref={search} autoComplete="off" onFocus={() => setSuggesting(true)} type="search" aria-label="Search bookstore" placeholder="Search books, authors or genres"
            value={searchQuery} onChange={event => {
              setSearchQuery(event.target.value);
              setSuggesting(true);
            }} />
          <div className="search-matches" inert={!showMatches} aria-hidden={!showMatches}>
            {matches.map(book => (
              <button key={book.id} type="button" onClick={() => {
                setSuggesting(false);
                onSearchSubmit(book.title);
              }}>
                <strong>{book.title}</strong>
                <span>{book.author}</span>
              </button>
            ))}
          </div>
        </form>
        <div className="shop-tools">
          <button aria-label="Toggle theme" aria-pressed={darkMode} onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? <Sun /> : <Moon />}
          </button>
          <button aria-label={`Wishlist (${wishlistCount})`} onClick={onOpenWishlist}>
            <Heart />{wishlistCount > 0 && <span key={wishlistCount}>{wishlistCount}</span>}
          </button>
          <button data-cart aria-label={`Cart (${cartCount})`} onClick={onOpenCart}>
            <ShoppingBag />{cartCount > 0 && <span key={cartCount}>{cartCount}</span>}
          </button>
        </div>
        <div className="shop-desktop">{account}</div>
      </nav>
    </header>
  );
}
