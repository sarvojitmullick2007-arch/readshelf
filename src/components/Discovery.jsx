import { useMemo } from 'react';
import {
  ArrowRight, ArrowUpRight, BookOpen, BriefcaseBusiness, Feather, Heart,
  History, Landmark, Library, Drama, Search, ShoppingBag, Sprout,
  ScrollText, Coins, UserRound,
} from 'lucide-react';
import GenreArt from './GenreArt';
import BookCover from './BookCover';
import { flyToCart, revealOnce, tilt } from '../lib/motion';
import { formatPriceOrUnavailable } from '../utils/currency';
import '../styles/discovery.css';

const icons = {
  biography: UserRound, business: BriefcaseBusiness, finance: Coins,
  'historical-fiction': ScrollText, history: History, mystery: Search,
  mythology: Feather, plays: Drama, politics: Landmark, romance: Heart,
  'self-help': Sprout, all: Library,
};

const shelves = [
  {
    id: 'bestsellers', slug: 'fiction', title: 'Literary Essentials',
    description: 'Novels of love, ambition and rebellion, from the drawing room to the dystopian state.',
    picks: ['anna-karenina', '1984', 'the-great-gatsby', 'the-handmaids-tale'],
  },
  {
    id: 'collections', slug: 'science', title: 'Science & Discovery',
    description: 'Follow the big questions from life on Earth to worlds imagined beyond it.',
    picks: ['cosmos', 'dune', 'a-brief-history-of-time'],
  },
  {
    id: 'philosophy', slug: 'philosophy', title: 'The Philosophy Shelf',
    description: 'Starting points for thinking about freedom, justice and the good life.',
    picks: ['the-republic', 'meditations', 'the-second-sex', 'the-myth-of-sisyphus'],
  },
  {
    id: 'recent', slug: 'all', title: 'Recently Added',
    description: 'The latest books to find their way onto our shelves.',
  },
];

function buildShelves(books) {
  // The API returns newest first. Reserve those titles before filling the other shelves.
  const recent = books.slice(0, 4);
  const reserved = new Set(recent.map(book => book.id));
  return shelves.map(({ slug, picks }) => {
    if (!picks) return recent;
    const eligible = books.filter(book => book.categorySlug === slug && !reserved.has(book.id));
    const preferred = picks.map(key => eligible.find(book => book.slug === key)).filter(Boolean);
    return [...new Set([...preferred, ...eligible])].slice(0, picks.length);
  });
}

function GenreDirectory({ categories, onBrowse }) {
  const featured = shelves.slice(0, 3).map(shelf => categories.find(c => c.slug === shelf.slug)).filter(Boolean);
  const remaining = categories.filter(c => c.slug !== 'all' && !featured.includes(c));
  return (
    <section id="genres" className="discovery-wrap">
      <h2 ref={revealOnce}>Explore by genre</h2>
      <div className="genre-mosaic">
        {[...featured, ...remaining, { slug: 'all', name: 'All books' }].map((category, index) => {
          const { slug, name, bookCount } = category;
          const Icon = icons[slug] || BookOpen;
          const large = featured.includes(category);
          return (
            <button key={slug} ref={revealOnce} style={{ '--delay': (index % 4) * 45 + 'ms' }}
              className={large ? 'genre-link illustrated' : 'genre-link compact-genre'}
              onClick={() => onBrowse(slug)}>
              {large ? <GenreArt slug={slug} /> : <Icon className="genre-icon" size={20} aria-hidden="true" />}
              <span className="genre-label">
                {name}
                {Number.isInteger(bookCount) && <small>{bookCount} {bookCount === 1 ? 'book' : 'books'}</small>}
              </span>
              <ArrowUpRight className="genre-arrow" size={18} aria-hidden="true" />
            </button>
          );
        })}
      </div>
    </section>
  );
}

function ShelfBook({ book, onOpenBook, onToggleWishlist, onAddToCart, saved, inCart }) {
  return (
    <article ref={revealOnce} className="book-card shelf-book" {...tilt}>
      <button className="shelf-open" onClick={() => onOpenBook(book)} aria-label={`View ${book.title} by ${book.author}`}>
        <span className="shelf-cover"><BookCover book={book} /></span>
        <span className="shelf-info"><strong>{book.title}</strong><small>{book.author}</small></span>
      </button>
      <div className="shelf-tools">
        <span>{formatPriceOrUnavailable(book.price ?? book.retailPrice)}</span>
        <button aria-pressed={saved} aria-label={`Save ${book.title}`} onClick={() => onToggleWishlist(book)}>
          <Heart size={16} fill={saved ? 'currentColor' : 'none'} />
        </button>
        <button aria-label={`Add ${book.title} to cart`} className={inCart ? 'in-bag' : ''}
          onClick={event => { onAddToCart(book); flyToCart(event.currentTarget); }}>
          <ShoppingBag size={16} />
        </button>
      </div>
    </article>
  );
}

function SellerFeature({ books, onSell }) {
  const pair = ['the-book-thief', 'one-hundred-years-of-solitude']
    .map(slug => books.find(book => book.slug === slug)).filter(Boolean);
  return (
    <section id="sell" className="discovery-wrap">
      <div className="seller-feature" ref={revealOnce}>
        <div>
          <h2>Your finished read could be someone's next favourite.</h2>
          <p>List a book from your shelf and pass the story on to another reader.</p>
          <button onClick={onSell}>List a Book <ArrowRight size={17} /></button>
        </div>
        <div className="seller-art" aria-hidden="true">
          {(pair.length === 2 ? pair : books.slice(-2)).map(book => (
            <span key={book.id}><BookCover book={book} /></span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Discovery({ categories, books, isLoading, onBrowse, onSell, cartItems, wishlistItems, ...actions }) {
  const selections = useMemo(() => buildShelves(books), [books]);
  return (
    <div className="discovery">
      <GenreDirectory categories={categories} onBrowse={onBrowse} />
      {shelves.map(({ id, title, slug, description }, index) => (
        (isLoading || selections[index].length > 0) && <section key={id} id={id} data-genre className="curated">
          <div className="discovery-wrap">
            <div className="shelf-heading">
              <div>
                <h2 ref={revealOnce}>{title}</h2>
                <p>{description}</p>
              </div>
              <button aria-label={`View collection: ${title}`}
                onClick={() => onBrowse(slug, id === 'recent' ? 'recent' : 'featured')}>
                View Collection <ArrowRight size={16} />
              </button>
            </div>
            <div className="shelf-row">
              {isLoading && <span className="shelf-placeholder" aria-label="Loading books" />}
              {selections[index].map(book => (
                <ShelfBook key={book.id} book={book} {...actions}
                  saved={wishlistItems.some(item => item.id === book.id)}
                  inCart={cartItems.some(item => item.id === book.id)} />
              ))}
            </div>
          </div>
        </section>
      ))}
      <SellerFeature books={books} onSell={onSell} />
    </div>
  );
}

export default Discovery;
