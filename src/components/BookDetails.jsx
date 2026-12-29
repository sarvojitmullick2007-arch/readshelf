import { offerPrice } from '../lib/catalogue';
import { useEffect, useRef, useState } from 'react';
import { ChevronRight, Heart, ShoppingBag, X, ZoomIn } from 'lucide-react';
import BookCover from './BookCover';
import BookCard from './BookCard';
import { api } from '../lib/api';
import { revealOnce, tilt } from '../lib/motion';
import '../styles/book-details.css';

const money = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0 });


function CoverPreview({ book }) {
  const dialog = useRef(null);
  return (
    <div className="detail-art" {...tilt}>
      <button aria-label="Zoom book cover" aria-haspopup="dialog" onClick={() => dialog.current.showModal()}>
        <BookCover book={book} />
        <ZoomIn size={21} />
      </button>
      <dialog ref={dialog} aria-label={book.title + ' cover'} onClick={() => dialog.current.close()}>
        <button aria-label="Close preview"><X /></button>
        <BookCover book={book} />
      </dialog>
    </div>
  );
}

export default function BookDetails({ slug, books, onNavigate, onGenre, onOpenBook, onAddToCart,
  onBuyNow, cartItems, wishlistItems, onToggleWishlist }) {
  const known = books.find(item => encodeURIComponent(item.slug || item.id) === slug);
  const [loaded, setLoaded] = useState(null);
  const [failed, setFailed] = useState(false);
  const book = known || loaded;
  const heading = useRef(null);

  useEffect(() => {
    if (known) return;
    let active = true;
    async function load() {
      const local = sessionStorage.getItem('readshelf-listing-' + slug);
      const result = local ? JSON.parse(local) : await api.getBookBySlug(decodeURIComponent(slug));
      if (!result?.title) throw new Error('Missing book');
      if (active) setLoaded(result);
    }
    load().catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, [known, slug]);

  useEffect(() => {
    if (!book) return;
    const original = document.title;
    document.title = book.title + ' | ReadShelf';
    heading.current?.focus({ preventScroll: true });
    return () => { document.title = original; };
  }, [book]);

  if (!book) return (
    <div className="book-page">
      <p role="status">{failed ? 'We could not find or load this book.' : 'Loading book details...'}</p>
      <button onClick={() => onNavigate('catalog')}>Browse the catalogue</button>
    </div>
  );

  const local = book.listingDetails;
  const info = local || book;
  const price = offerPrice(book);
  const item = price ? { ...book, price, retailPrice: price } : book;
  const saved = wishlistItems.some(entry => entry.id === book.id);
  const inCart = cartItems.some(entry => entry.id === book.id);
  const genre = book.categoryName || (book.genre !== 'General' && book.genre);
  const facts = [
    ['Publisher', info.publisher], ['Published', info.publishedYear],
    ['ISBN', info.isbn13 || info.isbn || info.isbn10],
    ['Language', info.language !== 'English' && info.language],
    ['Pages', info.pages], ['Format', (local || book.listingId || book.format !== 'Paperback') && book.format],
    ['Edition', !local && book.edition], ['Condition notes', info.conditionNote],
  ].filter(([, value]) => value && String(value).trim());
  const related = books.filter(other => other.id !== book.id && other.slug !== book.slug &&
    (book.categorySlug ? other.categorySlug === book.categorySlug : genre && other.genre === genre)).slice(0, 4);

  return (
    <article className="book-page">
      <div className="detail-main">
        <CoverPreview book={local ? { ...book, isbn: local.isbn } : book} />
        <div className="product-copy">
          <nav aria-label="Breadcrumb">
            <button onClick={() => onNavigate('home')}>Home</button><ChevronRight />
            <button onClick={() => onNavigate('catalog')}>Catalogue</button>
            {book.categorySlug && genre && <><ChevronRight /><button onClick={() => onGenre(book.categorySlug)}>{genre}</button></>}
          </nav>
          <div>
            {genre && <span className="detail-label">{genre}</span>}
            <h1 ref={heading} tabIndex={-1}>{book.title}</h1>
            {book.author && <p className="byline">by {book.author}</p>}
          </div>
          <div className="offer">
            {price ? <>
              <strong>{book.offerCount > 1 && 'From '}{money.format(price)}</strong>
              <p>{local ? 'Available' : book.offerCount === 1 ? '1 offer available' : book.offerCount + ' offers available'}</p>
              {(local || book.listingId) && book.condition && <p>Condition: {book.condition}</p>}
            </> : <>
              <strong>Currently unavailable</strong>
              <p>No purchasable listing for this edition.</p>
              {book.retailPrice > 0 && <p>Reference price: {money.format(book.retailPrice)}</p>}
            </>}
          </div>
          <div className="product-actions">
            <button disabled={!price} onClick={() => onAddToCart(item)}><ShoppingBag size={18} />{inCart && price ? 'Add another' : 'Add to Cart'}</button>
            <button aria-pressed={saved} onClick={() => onToggleWishlist(item)}>
              <Heart size={18} fill={saved ? 'currentColor' : 'none'} />{saved ? 'Saved' : 'Wishlist'}
            </button>
            {price && <button onClick={() => onBuyNow(item)}>Buy now</button>}
          </div>
        </div>
      </div>
      {(info.description?.trim() || facts.length > 0) && (
        <section className="book-facts" ref={revealOnce}>
          {info.description?.trim() && <div><h2>About the book</h2><p>{info.description}</p></div>}
          {facts.length > 0 && <div><h2>Edition details</h2><dl>
            {facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl></div>}
        </section>
      )}
      {related.length > 0 && <section className="related-shelf">
        <h2 ref={revealOnce}>You May Also Enjoy</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {related.map(other => <BookCard key={other.id} detailPreview
            book={{ ...other, price: offerPrice(other), retailPrice: offerPrice(other) }}
            onOpenBook={onOpenBook} onToggleWishlist={() => onToggleWishlist(other)}
            isWishlisted={wishlistItems.some(entry => entry.id === other.id)} />)}
        </div>
      </section>}
    </article>
  );
}
