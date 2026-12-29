import { catalogueURL, defaults, readCatalogue } from './catalogue';
import { useCallback, useEffect, useLayoutEffect, useState } from 'react';

function readRoute() {
  const match = window.location.pathname.match(/^\/books\/([^/]+)\/?$/);
  return { slug: match?.[1] || '', ...window.history.state?.readShelf };
}

export default function useBookRoute() {
  const [filters, setFilters] = useState(readCatalogue);
  const [route, setRoute] = useState(readRoute);

  useEffect(() => {
    const restore = () => {
      const next = readRoute();
      setRoute(next);
      if (!next.slug) setFilters(readCatalogue());
    };
    window.addEventListener('popstate', restore);
    return () => window.removeEventListener('popstate', restore);
  }, []);

  useLayoutEffect(() => {
    if (route.section) document.getElementById(route.section)?.scrollIntoView();
    else if (route.slug || route.top != null) window.scrollTo({ top: route.top ?? 0, behavior: 'instant' });
  }, [route]);

  const navigate = useCallback((path, next) => {
    const history = window.history;
    history.replaceState({ ...history.state, readShelf: { top: window.scrollY } }, '');
    history.pushState({ readShelf: next }, '', path);
    setRoute(readRoute());
  }, []);

  const openBook = useCallback(book => {
    const key = encodeURIComponent(book.slug || book.id);
    if (!book.slug) sessionStorage.setItem('readshelf-listing-' + key, JSON.stringify(book));
    navigate('/books/' + key, {});
  }, [navigate]);

  function updateCatalogue(changes, { replace = false, jump = false } = {}) {
    const next = { ...filters, page: 1, ...changes };
    setFilters(next);
    const url = catalogueURL(next);
    if (route.slug) {
      if (jump) navigate(url, { section: 'catalog' });
      return;
    }
    const history = window.history;
    if (replace) history.replaceState(history.state, '', url);
    else if (url !== window.location.pathname + window.location.search + window.location.hash) {
      history.pushState(null, '', url);
    }
    if (jump) document.getElementById('catalog')?.scrollIntoView();
  }

  function scrollToSection(section) {
    if (section === 'catalog') {
      updateCatalogue({ page: filters.page }, { jump: true });
      return;
    }
    if (route.slug) {
      setFilters(defaults);
      navigate('/', { section });
    }
    else document.getElementById(section)?.scrollIntoView();
  }

  return { filters, updateCatalogue, slug: route.slug, openBook, scrollToSection };
}
