import { tilt } from '../lib/motion';
import { ArrowRight } from 'lucide-react';
import odyssey from '../assets/9780140268867.jpg';
import mockingbird from '../assets/9780061120084.jpg';
import pride from '../assets/9780141439518.jpg';

// Local copies of the catalogue's Open Library covers, keyed by edition ISBN.
const covers = [
  [odyssey, 'The Odyssey', 'Homer'],
  [mockingbird, 'To Kill a Mockingbird', 'Harper Lee'],
  [pride, 'Pride and Prejudice', 'Jane Austen'],
];

export default function Hero({ onExploreClick, onSellClick }) {
  return (
    <div className="book-hero">
      <div className="hero-grid">
        <div className="hero-copy">
          <h1><span>Good books</span> <span>deserve</span> <span>another <em>chapter.</em></span></h1>
          <p>Discover pre-loved books, explore curated collections, and give great stories a new home.</p>
          <div className="hero-actions">
            <button onClick={onExploreClick}>Explore Books <ArrowRight size={18} /></button>
            <button onClick={onSellClick}>Sell Your Books</button>
          </div>
        </div>
        <div className="hero-shelf" {...tilt}>
          {covers.map(([src, title, author]) => (
            <div className="hero-volume" key={src}>
              <span>{title}<small>{author}</small></span>
              <img src={src} alt="" width="320" height="500" decoding="async"
                onError={event => { event.currentTarget.style.display = 'none'; }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
