import { revealOnce } from './lib/motion';
import './styles/motion.css';
import React, { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Catalogue from './components/Catalogue';
import { defaults } from './lib/catalogue';
import BookDetails from './components/BookDetails';
import useBookRoute from './lib/useBookRoute';
import CartDrawer from './components/CartDrawer';
import WishlistDrawer from './components/WishlistDrawer';
import AuthModal from './components/AuthModal';

const SellBookModal = lazy(() => import('./components/SellBookModal'));
const CheckoutModal = lazy(() => import('./components/CheckoutModal'));
const OrdersModal = lazy(() => import('./components/OrdersModal'));
const SellerDashboardModal = lazy(() => import('./components/SellerDashboardModal'));
const TermsModal = lazy(() => import('./components/TermsModal'));
const PrivacyModal = lazy(() => import('./components/PrivacyModal'));
import Footer from './components/Footer';
import Toast from './components/Toast';
import { api } from './lib/api';
import Discovery from './components/Discovery';

export default function App() {

  // Dark Mode Theme State
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('readshelf-theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('readshelf-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('readshelf-theme', 'light');
    }
  }, [darkMode]);

  // Books data state - fetched from Express/Neon API with fallback to initial catalog
  const [books, setBooks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [totalBooks, setTotalBooks] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  // Cart state
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem('readshelf-cart');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return [];
      }
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem('readshelf-cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // Wishlist state
  const [wishlistItems, setWishlistItems] = useState(() => {
    const saved = localStorage.getItem('readshelf-wishlist');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return [];
      }
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem('readshelf-wishlist', JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  // User auth state
  const [currentUser, setCurrentUser] = useState(null);
  useEffect(() => {
    let active = true;
    api.session().then(user => {
      if (active) setCurrentUser(previous => previous ?? user);
    }).catch(() => {});
    return () => { active = false; };
  }, []);

  // Modals & Drawers state
  const { filters, updateCatalogue, slug, openBook, scrollToSection } = useBookRoute();
  const [isSellModalOpen, setIsSellModalOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isTermsOpen, setIsTermsOpen] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState('login');
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);
  const [isSellerDashboardOpen, setIsSellerDashboardOpen] = useState(false);
  const [checkoutData, setCheckoutData] = useState(null);

  // Toast state
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'info') => {
    setToast({ message, type, id: Date.now() });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(timer);
  }, [toast]);

  // Ignore stale responses if the storefront is unmounted during loading.
  useEffect(() => {
    let active = true;
    api.getBooks({ page: 1, limit: 100 })
      .then(async response => {
        const records = [...response.books];
        for (let page = 2; active && page <= response.totalPages; page++) {
          const batch = await api.getBooks({ page, limit: 100 });
          records.push(...batch.books);
        }
        if (!active) return;
        setBooks(records);
        setTotalBooks(response.total);
      })
      .catch(err => {
        if (!active) return;
        console.error('Failed to load books:', err);
        showToast('Books could not load. Please refresh to try again.', 'error');
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => { active = false; };
  }, [showToast]);

  // Fetch categories from API
  useEffect(() => {
    api.getCategories()
      .then(data => {
        const allCat = { id: 'all', name: 'All Categories', slug: 'all', icon: '📚', description: null, bookCount: totalBooks };
        setCategories([allCat, ...data]);
      })
      .catch(err => {
        console.error('Failed to load categories:', err.message);
        setCategories([{ id: 'all', name: 'All Categories', slug: 'all', icon: '📚', description: null, bookCount: totalBooks }]);
      });
  }, [totalBooks]);

  // Cart handlers
  const handleAddToCart = useCallback(book => {
    const exists = cartItems.some(item => item.id === book.id);
    setCartItems(prev => exists
      ? prev.map(item => item.id === book.id ? { ...item, quantity: item.quantity + 1 } : item)
      : [...prev, { ...book, quantity: 1 }]);
    showToast(exists ? `Increased quantity of "${book.title}" in cart` : `Added "${book.title}" to cart`, 'success');
  }, [cartItems, showToast]);

  const handleUpdateQuantity = (bookId, newQuantity) => {
    if (newQuantity <= 0) {
      handleRemoveFromCart(bookId);
    } else {
      setCartItems(prev =>
        prev.map(item => item.id === bookId ? { ...item, quantity: newQuantity } : item)
      );
    }
  };

  const handleRemoveFromCart = (bookId) => {
    const item = cartItems.find(i => i.id === bookId);
    setCartItems(prev => prev.filter(i => i.id !== bookId));
    if (item) {
      showToast(`Removed "${item.title}" from cart`, 'info');
    }
  };

  const handleToggleWishlist = useCallback(book => {
    const saved = wishlistItems.some(item => item.id === book.id);
    setWishlistItems(prev => saved ? prev.filter(item => item.id !== book.id) : [...prev, book]);
    if (saved) showToast(`Removed "${book.title}" from saved shelf`);
    else showToast(`Saved "${book.title}" to your library`, 'success');
  }, [wishlistItems, showToast]);

  const handleMoveWishlistToCart = (book) => {
    handleAddToCart(book);
    setWishlistItems(prev => prev.filter(item => item.id !== book.id));
  };

  const handleBookCreated = async listing => {
    setCurrentUser(user => user && { ...user, sellerReady: true });
    try {
      const book = await api.getBookBySlug(listing.book.slug);
      setBooks(prev => prev.some(item => item.id === book.id)
        ? prev.map(item => item.id === book.id ? book : item)
        : [book, ...prev]);
      if (!books.some(item => item.id === book.id)) setTotalBooks(total => total + 1);
    } catch {
      showToast('Published. Refresh the catalogue to see the latest offer.', 'info');
    }
  };

  const handleLogout = async () => {
    try {
      await api.logout();
      setCurrentUser(null);
      localStorage.removeItem('readshelf-user');
      showToast('Signed out successfully', 'info');
    } catch {
      showToast('Could not sign out. Please retry.', 'error');
    }
  };

  const handleInstantBuyNow = (book) => {
    const inCart = cartItems.find(i => i.id === book.id);
    const updatedCart = inCart
      ? cartItems
      : [...cartItems, { ...book, quantity: 1 }];

    setCartItems(updatedCart);


    const subtotal = updatedCart.reduce((acc, i) => acc + (i.price * i.quantity), 0);
    const shippingFee = subtotal >= 499 ? 0 : 49;
    const finalTotal = subtotal + shippingFee;

    setCheckoutData({
      subtotal,
      discountAmount: 0,
      shippingFee,
      finalTotal,
      cartItems: updatedCart
    });

    setIsCheckoutOpen(true);
  };


  const browseCollection = (genre, sort = 'featured') => {
    updateCatalogue({ ...defaults, genre, sort }, { jump: true });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--rs-color-bg)] text-[var(--rs-color-text)]">
      
      {/* 1. Header and navigation */}
      <Navbar
        books={books}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        cartCount={cartItems.reduce((acc, item) => acc + (item.quantity || 1), 0)}
        wishlistCount={wishlistItems.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenSellModal={() => setIsSellModalOpen(true)}
        onOpenAuthModal={(mode) => {
          setAuthModalMode(mode);
          setIsAuthModalOpen(true);
        }}
        currentUser={currentUser}
        onLogout={handleLogout}
        onNavigateSection={scrollToSection}
        searchQuery={filters.q}
        setSearchQuery={q => updateCatalogue({ q }, { replace: !!filters.q })}
        onSearchSubmit={(q = filters.q) => updateCatalogue({ q }, { jump: true })}
        categories={categories}
        selectedCategory={filters.genre}
        onSelectCategory={genre => updateCatalogue({ genre }, { jump: true })}
      />

      <main className="flex-1">
        {slug ? (
          <BookDetails key={slug} slug={slug} books={books}
            onNavigate={scrollToSection} onGenre={browseCollection} onOpenBook={openBook}
            onAddToCart={handleAddToCart} onBuyNow={handleInstantBuyNow}
            cartItems={cartItems} wishlistItems={wishlistItems}
            onToggleWishlist={handleToggleWishlist} />
        ) : <>
        
        {/* 2. Bookstore Hero Section */}
        <section id="home">
          <Hero
            onExploreClick={() => scrollToSection('catalog')}
            onSellClick={() => setIsSellModalOpen(true)}
          />
        </section>

        <Discovery
          categories={categories}
          books={books}
          isLoading={isLoading}
          onBrowse={browseCollection}
          onSell={() => setIsSellModalOpen(true)}
          onOpenBook={openBook}
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
          cartItems={cartItems}
          wishlistItems={wishlistItems}
        />

        <Catalogue books={books} categories={categories} isLoading={isLoading}
          filters={filters} update={updateCatalogue} onOpenBook={openBook}
          onAddToCart={handleAddToCart} cartItems={cartItems}
          onToggleWishlist={handleToggleWishlist} wishlistItems={wishlistItems} />

        {/* 9. About, Service & FAQ Sections */}
        <section ref={revealOnce} id="about" className="py-12 bg-[var(--rs-color-surface)] border-b border-[var(--rs-border-width)] border-[var(--rs-color-border)]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[color-mix(in_srgb,var(--rs-color-primary)_10%,transparent)] text-[var(--rs-color-primary)] text-[var(--rs-text-xs)] font-bold uppercase tracking-wider">
              <span>About ReadShelf</span>
            </div>
            <h2 ref={revealOnce} className="text-2xl sm:text-3xl font-bold font-display text-[var(--rs-color-text)]">
              Sustainable, verified reading across India
            </h2>
            <p className="text-[var(--rs-text-xs)] sm:text-[var(--rs-text-sm)] text-[var(--rs-color-text-soft)] leading-relaxed max-w-2xl mx-auto">
              ReadShelf was founded to give books a second chapter. We connect readers, students, and independent book lovers across India to buy, sell, and circulate authentic physical copies with zero listing fees and protected escrow deliveries.
            </p>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="py-12 border-b border-[var(--rs-border-width)] border-[var(--rs-color-border)]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="text-center mb-6">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--rs-color-primary)]">Help & Questions</span>
              <h2 ref={revealOnce} className="text-xl sm:text-2xl font-bold font-display text-[var(--rs-color-text)]">Frequently Asked Questions</h2>
            </div>

            <div className="space-y-3 text-[var(--rs-text-xs)] sm:text-[var(--rs-text-sm)]">
              <div className="p-4 rounded bg-[var(--rs-color-surface)] border border-[var(--rs-color-border)]">
                <h4 className="font-bold text-[var(--rs-color-text)]">How is book condition verified?</h4>
                <p className="text-[var(--rs-color-text-soft)] mt-1 text-[var(--rs-text-xs)] leading-relaxed">
                  Every listed volume is catalogued by its binding, pages, and spine status. In addition, our 48-hour escrow protection ensures that if a received volume differs from its condition description, you receive a full refund.
                </p>
              </div>

              <div className="p-4 rounded bg-[var(--rs-color-surface)] border border-[var(--rs-color-border)]">
                <h4 className="font-bold text-[var(--rs-color-text)]">How does courier dispatch work in India?</h4>
                <p className="text-[var(--rs-color-text-soft)] mt-1 text-[var(--rs-text-xs)] leading-relaxed">
                  We provide flat ₹49 standard tracked shipping across all Indian pincodes, with complimentary shipping on orders above ₹499. Prepaid waybills are generated directly for sellers.
                </p>
              </div>

              <div className="p-4 rounded bg-[var(--rs-color-surface)] border border-[var(--rs-color-border)]">
                <h4 className="font-bold text-[var(--rs-color-text)]">Can I list books from my own personal shelf?</h4>
                <p className="text-[var(--rs-color-text-soft)] mt-1 text-[var(--rs-text-xs)] leading-relaxed">
                  Yes! Click "Sell a Book" in the navigation bar to enter an ISBN. Title and edition details will automatically autofill, and your listing will be ready for readers immediately with zero listing fees.
                </p>
              </div>
            </div>
          </div>
        </section>

        </>}
      </main>

      {/* 10. Complete Bookstore Footer */}
      <Footer
        onNavigateSection={scrollToSection}
        onOpenTerms={() => setIsTermsOpen(true)}
        onOpenPrivacy={() => setIsPrivacyOpen(true)}
      />

      {/* Modals & Drawers */}


      {isSellModalOpen && <SellBookModal
        categories={categories} books={books} onUser={setCurrentUser}
        onClose={() => setIsSellModalOpen(false)}
        onBookCreated={handleBookCreated}
        currentUser={currentUser}
      />}

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onProceedToCheckout={(data) => {
          setCheckoutData(data);
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistItems={wishlistItems}
        onRemoveWishlist={(id) => setWishlistItems(prev => prev.filter(b => b.id !== id))}
        onMoveToCart={handleMoveWishlistToCart}
      />

      <Suspense fallback={null}>
        <CheckoutModal
          isOpen={isCheckoutOpen}
          onClose={() => setIsCheckoutOpen(false)}
          checkoutData={checkoutData}
          user={currentUser}
          onRequireAuth={() => {
            setAuthModalMode('login');
            setIsAuthModalOpen(true);
          }}
          onViewOrders={() => setIsOrdersOpen(true)}
          onOrderCompleted={(orderId) => {
            setCartItems([]);
            showToast(`Order #${orderId} confirmed`, 'success');
          }}
        />

        <OrdersModal
          isOpen={isOrdersOpen}
          onClose={() => setIsOrdersOpen(false)}
          user={currentUser}
          onRequireAuth={() => {
            setAuthModalMode('login');
            setIsAuthModalOpen(true);
          }}
        />

        <SellerDashboardModal
          isOpen={isSellerDashboardOpen}
          onClose={() => setIsSellerDashboardOpen(false)}
          user={currentUser}
          onRequireAuth={() => {
            setAuthModalMode('login');
            setIsAuthModalOpen(true);
          }}
          onOpenSellModal={() => setIsSellModalOpen(true)}
        />
      </Suspense>

      {isAuthModalOpen && <AuthModal
        isOpen
        onClose={() => setIsAuthModalOpen(false)}
        initialMode={authModalMode}
        onLoginSuccess={(user) => {
          setCurrentUser(user);
          showToast(`Welcome back, ${user.name}`, 'success');
        }}
      />}

      <TermsModal
        isOpen={isTermsOpen}
        onClose={() => setIsTermsOpen(false)}
      />

      <PrivacyModal
        isOpen={isPrivacyOpen}
        onClose={() => setIsPrivacyOpen(false)}
      />

      {/* Floating Notifications */}
      {toast && (
        <Toast
          key={toast.id}
          toast={toast}
          onClose={() => setToast(null)}
        />
      )}

    </div>
  );
}
