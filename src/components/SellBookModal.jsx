import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, CircleCheck, ImagePlus, X } from 'lucide-react';
import { api } from '../lib/api';
import { checkStep, conditions, formats, isbnDigits, maxBytes, photoTypes, validISBN } from '../lib/listing';
import { INDIAN_STATES } from '../types/index';
import { fetchBookMetadataByIsbn } from '../services/pricingService';
import AuthModal from './AuthModal';
import TermsModal from './TermsModal';
import BookCover from './BookCover';
import '../styles/seller.css';

const steps = ['Book Details', 'Condition', 'Photos', 'Pricing', 'Review & Publish'];
const fresh = () => ({
  id: crypto.randomUUID(), title: '', author: '', isbn: '', publisher: '', pages: '',
  genre: '', format: '', description: '', condition: '', notes: '', price: '', mrp: '', photos: [],
});
const money = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0 });

async function preview(file) {
  if (!photoTypes.includes(file.type) || !file.size || file.size > maxBytes) {
    throw Error('Select a JPEG, PNG or WebP file up to 3 MB.');
  }
  const src = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(Error('Could not read this photo.'));
    reader.readAsDataURL(file);
  });
  const image = new Image();
  image.src = src;
  await image.decode().catch(() => { throw Error('This image cannot be opened. Choose another photo.'); });
  if (Math.min(image.width, image.height) < 64 || image.width * image.height > 24000000) {
    throw Error('Use photos at least 64 pixels per side and up to 24 megapixels.');
  }
  return src;
}

function PhotoStrip({ photos, remove }) {
  return <div className="copy-photos">{photos.map((src, i) => (
    <div key={i}>
      <img src={src} alt={`Copy photo ${i + 1}`} />
      {remove && <button type="button" aria-label={`Remove photo ${i + 1}`} onClick={() => remove(i)}><X size={16} /></button>}
    </div>
  ))}</div>;
}

export default function SellBookModal({ currentUser, onUser, onClose, onBookCreated, categories, books }) {
  const modal = useRef(null);
  const body = useRef(null);
  const submitting = useRef(false);
  const [data, setData] = useState(fresh);
  const [profile, setProfile] = useState({});
  const [step, setStep] = useState(0);
  const [furthest, setFurthest] = useState(0);
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState('');
  const [error, setError] = useState('');
  const [lookup, setLookup] = useState('');
  const [screen, setScreen] = useState('form');
  const [auth, setAuth] = useState(false);
  const [terms, setTerms] = useState(false);
  const [listing, setListing] = useState(null);
  const [mine, setMine] = useState([]);
  const genres = categories.filter(item => item.slug !== 'all');

  useEffect(() => {
    const dialog = modal.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  useEffect(() => {
    if (!dirty) return;
    function warn(event) { event.preventDefault(); event.returnValue = true; }
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);
  useEffect(() => {
    body.current.scrollTop = 0;
    body.current.focus({ preventScroll: true });
  }, [step, screen]);

  function close() {
    if (auth) return setAuth(false);
    if (terms) return setTerms(false);
    if (submitting.current) return;
    if (!dirty || window.confirm('Discard your unsaved listing and photos?')) onClose();
  }
  function change(fields) {
    setDirty(true);
    setError('');
    setData(prev => ({ ...prev, ...fields }));
  }
  function jump(index) {
    for (let i = step; i < index; i++) {
      const issue = checkStep(i, data, data.photos.length, currentUser?.verifiedSeller);
      if (issue) { setStep(i); setError(issue); return; }
    }
    setError('');
    setStep(index);
    setFurthest(prev => Math.max(prev, index));
  }
  function field(name, label, props = {}, choices) {
    const attrs = {
      value: data[name], onChange: e => {
        if (name === 'isbn') setLookup('');
        change({ [name]: e.target.value });
      }, ...props,
    };
    return <label>{label}
      {choices ? <select {...attrs}><option value="">Select</option>{choices.map(([value, text]) =>
        <option key={value} value={value}>{text}</option>)}</select> :
        props.rows ? <textarea {...attrs} /> : <input {...attrs} />}
    </label>;
  }

  async function lookupISBN() {
    setLookup('');
    if (!validISBN(data.isbn)) return setError('Enter a valid ISBN-10 or ISBN-13 to look up this edition.');
    setBusy('Looking up ISBN...');
    setError('');
    try {
      const isbn = isbnDigits(data.isbn);
      const match = books.find(book => [book.isbn13, book.isbn10, book.isbn].includes(isbn))
        || await fetchBookMetadataByIsbn(isbn, { signal: AbortSignal.timeout(9000) });
      if (!match?.title) return setLookup('No exact match. Enter the details manually.');
      const genre = genres.find(g => g.name === match.genre)?.slug;
      change({ title: match.title, author: match.author || '', genre: genre || '',
        publisher: match.publisher || '', pages: String(match.pages || ''),
        description: match.description?.slice(0, 2000) || '',
        format: formats.includes(match.format) ? match.format : '',
        mrp: match.mrp ? String(match.mrp) : '' });
      setLookup('ISBN matched. Check the details against your copy.');
    } catch { setLookup('Lookup unavailable. You can still enter the details manually.'); }
    finally { setBusy(''); }
  }

  async function addFiles(files) {
    if (busy || !files.length) return;
    if (data.photos.length + files.length > 6) return setError('Choose up to six photos in total.');
    setBusy('Preparing previews...');
    try {
      const photos = [...data.photos];
      for (const file of files) {
        const src = await preview(file);
        if (photos.includes(src)) throw Error('Choose different views of your book.');
        photos.push(src);
      }
      change({ photos });
    } catch (err) { setError(err.message); }
    finally { setBusy(''); }
  }

  async function showListings(id) {
    if (!currentUser) return setAuth(true);
    setError('');
    setBusy('Loading listings...');
    try {
      if (id) setListing(await api.listing(id));
      else setMine(await api.myListings());
      setScreen(id ? 'listing' : 'mine');
    } catch (err) {
      if (err.status === 401) onUser(null);
      setError(err.message);
    } finally { setBusy(''); }
  }

  async function submit(event) {
    event.preventDefault();
    if (busy || submitting.current) return;
    if (step < 4) return jump(step + 1);
    for (let i = 0; i < 4; i++) {
      const issue = checkStep(i, data, data.photos.length, currentUser?.verifiedSeller);
      if (issue) { jump(i); setError(issue); return; }
    }
    if (!currentUser) return setAuth(true);
    submitting.current = true;
    setBusy('Uploading and publishing...');
    setError('');
    try {
      const result = await api.publish({ ...data, profile: currentUser.sellerReady ? undefined : profile });
      if (!result?.id || result.status !== 'ACTIVE') throw Error('Publication was not confirmed. Retry to check this listing.');
      setListing(result);
      setDirty(false);
      setScreen('success');
      onBookCreated(result);
    } catch (err) {
      if (err.status === 401) { onUser(null); setAuth(true); }
      setError(err.message);
    } finally { submitting.current = false; setBusy(''); }
  }

  function another() {
    setData(fresh());
    setProfile({});
    setLookup('');
    setFurthest(0);
    jump(0);
    setScreen('form');
  }
  const cover = { ...data, isbn: validISBN(data.isbn) ? isbnDigits(data.isbn) : '', title: data.title || 'Book title', author: data.author || '' };
  const inForm = screen === 'form';
  return (
    <dialog className="seller-dialog" ref={modal} aria-labelledby="sell-modal-title"
      onCancel={e => { e.preventDefault(); close(); }}>
      <div className="seller-shell" inert={auth || terms}>
        <header>
          <h2 id="sell-modal-title">{inForm ? 'List a Book' : screen === 'mine' ? 'My Listings' : 'Your listing'}</h2>
          {inForm && !dirty && currentUser && <button disabled={!!busy} onClick={() => showListings()}>My Listings</button>}
          <button disabled={busy === 'Uploading and publishing...'} aria-label="Close seller form" onClick={close}><X size={21} /></button>
        </header>
        {inForm && <nav aria-label="Listing progress">
          {steps.map((name, i) => <button key={name} aria-current={step === i ? 'step' : undefined}
            disabled={i > furthest || !!busy} aria-label={name} onClick={() => jump(i)}>
            <b>{i < step ? <Check size={14} /> : i+1}</b><span>{name}</span>
          </button>)}
          <i style={{ transform: 'scaleX(' + (step + 1) / 5 + ')' }} />
        </nav>}
        <div className="seller-body" ref={body} tabIndex={-1}>
          {inForm ? <form id="listing-form" onSubmit={submit}>
            <fieldset disabled={!!busy} key={step} className="seller-step">
              <small>Step {step+1} of 5</small>
              <h3>{steps[step]}</h3>
              {step === 0 && <>
                <div className="isbn-line">
                  {field('isbn','ISBN (optional)', { maxLength: 24, placeholder: 'ISBN-10 or ISBN-13' })}
                  <button type="button" onClick={lookupISBN}>Look up ISBN</button>
                </div>
                <p role="status">{lookup || 'Look up an edition or enter the details below.'}</p>
                <div className="seller-book">
                  <div className="seller-cover"><BookCover book={cover} /><small>Reference cover</small></div>
                  <div className="seller-fields">
                    {field('title','Title',{maxLength:200})}
                    {field('author','Author',{maxLength:200})}
                    {field('publisher','Publisher (optional)',{maxLength:200})}
                    {field('pages','Pages (optional)',{inputMode:'numeric',maxLength:5})}
                    {field('genre','Genre',{},genres.map(g => [g.slug,g.name]))}
                    {field('format','Format',{},formats.map(f => [f,f]))}
                  </div>
                </div>
                {field('description','Description (optional)',{ rows:2,maxLength:2000 })}
              </>}
              {step === 1 && <>
                {Object.entries(conditions).map(([value,[name,hint]]) => <label className="condition-choice" key={value}>
                  <input type="radio" name="condition" checked={data.condition === value} onChange={() => change({condition:value})} />
                  <span>{name}<small>{hint}</small></span>
                </label>)}
                {field('notes','Condition notes (optional)',{rows:3,maxLength:500,placeholder:'Mention any writing, scuffs or repairs.'})}
              </>}
              {step === 2 && <>
                <p>Show the front, back and any wear. Use your own photos and keep personal details out of frame.</p>
                <label className="photo-drop" onDragOver={e => e.preventDefault()} onDrop={e => { e.preventDefault(); addFiles([...e.dataTransfer.files]); }}>
                  <ImagePlus /><strong>Choose photos or drop them here</strong>
                  <small>2 to 6 JPEG, PNG or WebP files, up to 3 MB each</small>
                  <input aria-label="Choose book photos" type="file" multiple accept={photoTypes.join(',')}
                    onChange={e => { addFiles([...e.target.files]); e.target.value = ''; }} />
                </label>
                <PhotoStrip photos={data.photos} remove={i => change({photos:data.photos.filter((_,j)=>i!==j)})} />
                <p>Local previews only. Photos are uploaded when you publish.</p>
              </>}
              {step === 3 && <>
                <p>Set the price for your copy. {currentUser?.verifiedSeller ? 'INR 10 to 50,000.' : 'INR 10 to 5,000 for unverified sellers.'}</p>
                <div className="seller-fields">
                  {field('price','Selling price (INR)',{inputMode:'decimal',maxLength:12})}
                  {field('mrp','Original price (INR, optional)',{inputMode:'decimal',maxLength:12})}
                </div>
              </>}
              {step === 4 && <>
                <div className="seller-book">
                  <div className="seller-cover"><BookCover book={cover} /><small>Reference cover</small></div>
                  <div><h3>{data.title}</h3><p>{data.author}</p>
                    <p>{[data.publisher, genres.find(g=>g.slug===data.genre)?.name, data.format, data.isbn, data.pages && data.pages+' pages'].filter(Boolean).join(' / ')}</p>
                    <p>{data.description}</p>
                    <strong>{money.format(+data.price)}</strong>{data.mrp && <p>Original price {money.format(+data.mrp)}</p>}
                    <p>{conditions[data.condition]?.[0]} {data.notes}</p>
                  </div>
                </div>
                <h4>Photos of your copy</h4><PhotoStrip photos={data.photos} />
                <p>Select a step above to edit it before publication.</p>
                {!currentUser ? <p>Sign in to publish. Your draft stays open.</p> : !currentUser.sellerReady &&
                  <SellerProfile profile={profile} setProfile={setProfile} onTerms={() => setTerms(true)} />}
              </>}
            </fieldset>
          </form> : <>
            {screen === 'success' && <div className="seller-success" role="status">
              <CircleCheck size={42} /><h3>Your book is listed.</h3><p>{listing.book.title}</p>
              <small>Listing ID {listing.id}</small>
              <button className="seller-primary" onClick={() => showListings(listing.id)}>View Listing</button>
            </div>}
            {screen === 'mine' && (mine.length ? mine.map(row =>
              <button className="listing-row" key={row.id} onClick={() => showListings(row.id)}>
                <span>{row.book.title}<small>{row.status}</small></span>{money.format(row.pricePaise/100)} <ArrowRight size={16} />
              </button>) : <p>No listings yet.</p>)}
            {screen === 'listing' && <>
              <small>{listing.status} / {listing.id}</small><h3>{listing.book.title}</h3>
              <p>{listing.book.authors}</p><strong>{money.format(listing.pricePaise/100)}</strong>
              <p>{conditions[listing.condition]?.[0]} {listing.conditionNotes}</p>
              <PhotoStrip photos={listing.photos} />
            </>}
          </>}
        </div>
        {error && <div role="alert">{error}</div>}
        <footer>
          {inForm ? <>
            <button disabled={!!busy} onClick={() => step ? jump(step-1) : close()}>{step ? 'Back' : 'Cancel'}</button>
            <button className="seller-primary" form="listing-form" type="submit" disabled={!!busy}>
              {busy || (step < 4 ? 'Next' : currentUser ? 'Publish listing' : 'Sign in to publish')} <ArrowRight size={17} />
            </button>
          </> : <>
            {screen !== 'mine' && <button disabled={!!busy} onClick={() => showListings()}>My Listings</button>}
            <button className="seller-primary" disabled={!!busy} onClick={another}>List Another Book</button>
          </>}
        </footer>
      </div>
      {auth && <AuthModal isOpen onClose={() => setAuth(false)} onLoginSuccess={onUser} />}
      {terms && <TermsModal isOpen onClose={() => setTerms(false)} />}
    </dialog>
  );
}

function SellerProfile({ profile, setProfile, onTerms }) {
  const bind = key => ({ value: profile[key] || '', onChange: e => setProfile({ ...profile, [key]: e.target.value }), required: true });
  return <div className="seller-profile">
    <h4>First listing: pickup details</h4>
    <p>These details are saved privately to your seller profile.</p>
    <div className="seller-fields">
      <label>Display name<input {...bind('displayName')} minLength={3} maxLength={50} /></label>
      <label>Mobile number<input {...bind('phone')} type="tel" pattern="[6-9][0-9]{9}" placeholder="10 digits" /></label>
      <label>Street address<input {...bind('streetAddress')} minLength={5} maxLength={200} /></label>
      <label>City<input {...bind('city')} minLength={2} maxLength={80} /></label>
      <label>State<select {...bind('state')}><option value="">Select</option>{INDIAN_STATES.map(s => <option key={s}>{s}</option>)}</select></label>
      <label>PIN code<input {...bind('pinCode')} inputMode="numeric" pattern="[1-9][0-9]{5}" /></label>
    </div>
    <button type="button" onClick={onTerms}>Read seller terms</button>
    <label><input required type="checkbox" checked={!!profile.agreedToAgreement}
      onChange={e => setProfile({...profile,agreedToAgreement:e.target.checked})} /> I agree to the seller terms.</label>
  </div>;
}
