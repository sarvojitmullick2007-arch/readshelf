import React, { useState, useEffect, useMemo } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoryChips from './components/CategoryChips';
import BookFilterBar from './components/BookFilterBar';
import BookGrid from './components/BookGrid';
import BookDetailsModal from './components/BookDetailsModal';
import SellBookModal from './components/SellBookModal';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import WishlistDrawer from './components/WishlistDrawer';
import AuthModal from './components/AuthModal';
import HowItWorks from './components/HowItWorks';
import SellBannerCTA from './components/SellBannerCTA';
import Footer from './components/Footer';
import Toast from './components/Toast';
import { INITIAL_BOOKS } from './data/initialBooks';

export default function App() {
  // Theme state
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

  // Books data state
  const [books, setBooks] = useState(() => {
    const saved = localStorage.getItem('readshelf-books');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return INITIAL_BOOKS;
      }
    }
    return INITIAL_BOOKS;
  });

  // Save books to localStorage when altered
  useEffect(() => {
    localStorage.setItem('readshelf-books', JSON.stringify(books));
  }, [books]);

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

  // User state
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('readshelf-user');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return null;
      }
    }
    return null;
  });

  // Modals & Drawers state
  const [selectedBook, setSelectedBook] = useState(null);
  const [isSellModalOpen, setIsSellModalOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState('login');
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [checkoutData, setCheckoutData] = useState(null);

  // Toast state
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'info') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast(prev => (prev?.message === message ? null : prev));
    }, 3500);
  };

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('all');
  const [selectedCondition, setSelectedCondition] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [viewMode, setViewMode] = useState('grid');

  // Check if any filter is active
  const isFiltered = Boolean(
    searchQuery.trim() !== '' ||
    selectedGenre !== 'all' ||
    selectedCondition !== 'all' ||
    priceRange !== 'all' ||
    verifiedOnly ||
    sortBy !== 'featured'
  );

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedGenre('all');
    setSelectedCondition('all');
    setPriceRange('all');
    setSortBy('featured');
    setVerifiedOnly(false);
    showToast('Filters cleared', 'info');
  };

  // Filtered & Sorted books
  const filteredBooks = useMemo(() => {
    let result = [...books];

    // Search query filter
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(book =>
        book.title.toLowerCase().includes(q) ||
        book.author.toLowerCase().includes(q) ||
        book.genre.toLowerCase().includes(q) ||
        (book.description && book.description.toLowerCase().includes(q))
      );
    }

    // Genre filter
    if (selectedGenre !== 'all') {
      result = result.filter(book =>
        book.genre.toLowerCase() === selectedGenre.toLowerCase()
      );
    }

    // Condition filter
    if (selectedCondition !== 'all') {
      result = result.filter(book => book.condition === selectedCondition);
    }

    // Price range filter
    if (priceRange === 'under-10') {
      result = result.filter(book => book.price < 10);
    } else if (priceRange === '10-15') {
      result = result.filter(book => book.price >= 10 && book.price <= 15);
    } else if (priceRange === 'over-15') {
      result = result.filter(book => book.price > 15);
    }

    // Verified sellers filter
    if (verifiedOnly) {
      result = result.filter(book => book.seller?.verified === true);
    }

    // Sorting
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'discount': {
        const discountA = (a.originalPrice - a.price) / a.originalPrice;
        const discountB = (b.originalPrice - b.price) / b.originalPrice;
        result.sort((a, b) => discountB - discountA);
        break;
      }
      default:
        // 'featured'
        result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
        break;
    }

    return result;
  }, [books, searchQuery, selectedGenre, selectedCondition, priceRange, verifiedOnly, sortBy]);

  // Navigation scroll helper
  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Cart operations
  const handleAddToCart = (book) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === book.id);
      if (existing) {
        showToast(`Increased quantity of "${book.title}" in cart`, 'success');
        return prev.map(item =>
          item.id === book.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        showToast(`Added "${book.title}" to cart!`, 'success');
        return [...prev, { ...book, quantity: 1 }];
      }
    });
  };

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

  // Wishlist operations
  const handleToggleWishlist = (book) => {
    setWishlistItems(prev => {
      const exists = prev.some(item => item.id === book.id);
      if (exists) {
        showToast(`Removed "${book.title}" from saved shelf`, 'info');
        return prev.filter(item => item.id !== book.id);
      } else {
        showToast(`Saved "${book.title}" to your shelf ❤️`, 'success');
        return [...prev, book];
      }
    });
  };

  const handleMoveWishlistToCart = (book) => {
    handleAddToCart(book);
    setWishlistItems(prev => prev.filter(item => item.id !== book.id));
  };

  // Sell Book creation
  const handleBookCreated = (newBook) => {
    setBooks(prev => [newBook, ...prev]);
    showToast(`"${newBook.title}" listed for sale on ReadShelf!`, 'success');
    scrollToSection('books');
  };

  // User Auth
  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
    localStorage.setItem('readshelf-user', JSON.stringify(user));
    showToast(`Welcome back, ${user.name}!`, 'success');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('readshelf-user');
    showToast('Logged out successfully', 'info');
  };

  // Checkout flow
  const handleProceedToCheckout = (data) => {
    setCheckoutData(data);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleInstantBuyNow = (book) => {
    // Add book to cart if not already
    const inCart = cartItems.find(i => i.id === book.id);
    const updatedCart = inCart
      ? cartItems
      : [...cartItems, { ...book, quantity: 1 }];

    setCartItems(updatedCart);
    setSelectedBook(null);

    const subtotal = updatedCart.reduce((acc, i) => acc + (i.price * i.quantity), 0);
    const shippingFee = subtotal >= 25 ? 0 : 2.99;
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

  const handleOrderCompleted = (orderId) => {
    setCartItems([]);
    showToast(`Order #${orderId} confirmed!`, 'success');
  };

  return (
    <div className="min-h-screen flex flex-col bg-stone-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-200">
      
      {/* Sticky Glass Navbar */}
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)}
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
      />

      {/* Main Page Body */}
      <main className="flex-1">
        
        {/* Hero Section with Search, CTAs & 3D Book Shelf */}
        <Hero
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onSearchSubmit={() => scrollToSection('books')}
          onExploreClick={() => scrollToSection('books')}
          onSellClick={() => setIsSellModalOpen(true)}
          onBookClick={(book) => setSelectedBook(book)}
          featuredBooks={books}
        />

        {/* Category Chips Bar */}
        <CategoryChips
          selectedGenre={selectedGenre}
          onSelectGenre={(genreId) => {
            setSelectedGenre(genreId);
            scrollToSection('books');
          }}
          books={books}
        />

        {/* Book Marketplace Section */}
        <section className="py-10 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                LIVE MARKETPLACE
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 dark:text-white">
                Featured Bookshelf
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-stone-500 dark:text-slate-400">
              Buy directly from verified book lovers or list your pre-read copies
            </p>
          </div>

          {/* Interactive Filter & View Control Bar */}
          <BookFilterBar
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            selectedCondition={selectedCondition}
            setSelectedCondition={setSelectedCondition}
            priceRange={priceRange}
            setPriceRange={setPriceRange}
            sortBy={sortBy}
            setSortBy={setSortBy}
            verifiedOnly={verifiedOnly}
            setVerifiedOnly={setVerifiedOnly}
            viewMode={viewMode}
            setViewMode={setViewMode}
            totalResults={filteredBooks.length}
            onResetFilters={handleResetFilters}
            isFiltered={isFiltered}
          />

          {/* Book Catalog Grid / List */}
          <BookGrid
            books={filteredBooks}
            onOpenBook={(book) => setSelectedBook(book)}
            onAddToCart={handleAddToCart}
            cartItems={cartItems}
            onToggleWishlist={handleToggleWishlist}
            wishlistItems={wishlistItems}
            viewMode={viewMode}
            onResetFilters={handleResetFilters}
            onOpenSellModal={() => setIsSellModalOpen(true)}
          />

        </section>

        {/* How Buying & Selling Works Section */}
        <HowItWorks
          onSellClick={() => setIsSellModalOpen(true)}
          onBrowseClick={() => scrollToSection('books')}
        />

        {/* Sell Banner Call to Action */}
        <SellBannerCTA
          onSellClick={() => setIsSellModalOpen(true)}
          onBrowseClick={() => scrollToSection('books')}
        />

      </main>

      {/* Footer */}
      <Footer
        onNavigateSection={scrollToSection}
        onOpenSellModal={() => setIsSellModalOpen(true)}
      />

      {/* Floating Toast Notification */}
      <Toast toast={toast} onClose={() => setToast(null)} />

      {/* Modals & Drawers */}
      <BookDetailsModal
        book={selectedBook}
        onClose={() => setSelectedBook(null)}
        onAddToCart={handleAddToCart}
        isInCart={selectedBook ? cartItems.some(i => i.id === selectedBook.id) : false}
        onToggleWishlist={handleToggleWishlist}
        isWishlisted={selectedBook ? wishlistItems.some(i => i.id === selectedBook.id) : false}
        onBuyNow={handleInstantBuyNow}
      />

      <SellBookModal
        isOpen={isSellModalOpen}
        onClose={() => setIsSellModalOpen(false)}
        onBookCreated={handleBookCreated}
        currentUser={currentUser}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onProceedToCheckout={handleProceedToCheckout}
      />

      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistItems={wishlistItems}
        onRemoveWishlist={(id) => setWishlistItems(prev => prev.filter(i => i.id !== id))}
        onMoveToCart={handleMoveWishlistToCart}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        checkoutData={checkoutData}
        onOrderCompleted={handleOrderCompleted}
      />

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        initialMode={authModalMode}
        onLoginSuccess={handleLoginSuccess}
      />

    </div>
  );
}
