import { useState } from 'react';

const localCovers = import.meta.glob('../assets/*.jpg', { eager: true, import: 'default' });

function coverSource(book) {
  const isbn = String(book.isbn13 || book.isbn || '').replace(/[\s-]/g, '');
  const local = localCovers[`../assets/${isbn}.jpg`];
  if (local) return local;
  const url = book.coverImage?.trim();
  // This catalogue entry points to an unrelated book on Open Library.
  if (book.slug === 'meditations' && url === 'https://covers.openlibrary.org/b/isbn/9780143114550-L.jpg') return;
  if (url) return url;
  if (/^(?:\d{13}|\d{9}[\dX])$/.test(isbn)) {
    return `https://covers.openlibrary.org/b/isbn/${isbn}-M.jpg?default=false`;
  }
}

export default function BookCover({ book }) {
  const src = coverSource(book);
  const [ready, setReady] = useState(null);
  return (
    <span className="edition" role="img" aria-label={`${book.title} by ${book.author}`}>
      {(!src || ready !== src) && (
        <span className="edition-type">
          <strong>{book.title}</strong>
          <small>{book.author}</small>
        </span>
      )}
      {src && (
        <img key={src} alt="" loading="lazy" decoding="async" src={src}
          className={ready === src ? 'is-loaded' : ''}
          onLoad={({ currentTarget }) => {
            // Open Library can return a successful 1x1 GIF for a missing edition.
            if (currentTarget.naturalWidth > 1 && currentTarget.naturalHeight > 1) setReady(src);
          }}
          onError={() => setReady(null)} />
      )}
    </span>
  );
}
