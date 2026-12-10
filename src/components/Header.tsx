
import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Menu,
  Search,
  ShoppingBag,
  X,
  Instagram,
  Dumbbell,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

import categories from '../data/categories.json';
import brands from '../data/brands.json';
import content from '../data/content.json';
import { useCart } from '../context/CartContext';
import { ThemeToggle } from './ThemeToggle';
import { BrandLogo } from './BrandLogo';

import {
  products,
  getBrandName,
  getCategoryName,
} from '../lib/productUtils';

import { formatPrice } from '../lib/format';

export function Header() {
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');

  const { count, openCart } = useCart();
  const navigate = useNavigate();


  const suggestions = useMemo(() => {
    const value = query.trim().toLowerCase();

    if (value.length < 2) return [];

    return products
      .filter((product) => {
        const searchableContent = [
          product.name,
          getBrandName(product.brandId),
          getCategoryName(product.categoryId),
          ...(product.tags ?? []),
        ]
          .join(' ')
          .toLowerCase();

        return searchableContent.includes(value);
      })
      .slice(0, 6);
  }, [query]);


  const closeMenus = () => {
    setMegaOpen(false);
    setMobileOpen(false);
    setSearchOpen(false);
  };

  useEffect(() => {
    if (!mobileOpen && !searchOpen && !megaOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeMenus();
    };

    window.addEventListener('keydown', handleEscape);

    return () => {
      window.removeEventListener('keydown', handleEscape);
    };
  }, [mobileOpen, searchOpen, megaOpen]);

  useEffect(() => {
    document.body.classList.toggle(
      'header-menu-open',
      mobileOpen || searchOpen
    );

    return () => {
      document.body.classList.remove('header-menu-open');
    };
  }, [mobileOpen, searchOpen]);

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const value = query.trim();

    if (!value) return;

    closeMenus();
    navigate(`/search?q=${encodeURIComponent(value)}`);
  };

  const openSearch = () => {
    setSearchOpen((value) => !value);
    setMobileOpen(false);
    setMegaOpen(false);
  };

  const toggleMobileMenu = () => {
    setMobileOpen((value) => !value);
    setSearchOpen(false);
    setMegaOpen(false);
  };

  const handleCart = () => {
    closeMenus();
    openCart();
  };

  return (
    <>
      {/* ANNOUNCEMENT BAR */}

      <div className="announcement-bar">
        <div className="announcement-track">
          <span>
            {Array.from({ length: 6 }, (_, index) => (
              <b key={index}>
                ✦ AUTHENTICITY MATTERS / NO COMPROMISES /
                TRAIN WITH INTENT /
              </b>
            ))}
          </span>
        </div>
      </div>

      <header className="site-header">

        {/* MAIN HEADER */}

        <div className="header-main container-wide">

          {/* MOBILE MENU BUTTON */}

          <button
            type="button"
            className={`mobile-menu-button icon-button ${mobileOpen ? 'is-active' : ''
              }`}
            onClick={toggleMobileMenu}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={mobileOpen ? 'close' : 'menu'}
                initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
                transition={{ duration: 0.18 }}
              >
                {mobileOpen ? <X size={21} /> : <Menu size={21} />}
              </motion.span>
            </AnimatePresence>
          </button>

          {/* LOGO */}

          <Link
            to="/"
            className="brand-lockup"
            onClick={closeMenus}
            aria-label="Bhagat Nutrition home"
          >
            <BrandLogo />
          </Link>

          {/* DESKTOP NAVIGATION */}

          <nav className="desktop-nav" aria-label="Main navigation">

            <Link to="/" onClick={closeMenus}>
              HOME
            </Link>

            <button
              type="button"
              className={`nav-shop-trigger ${megaOpen ? 'active' : ''
                }`}
              onMouseEnter={() => setMegaOpen(true)}
              onClick={() => setMegaOpen((value) => !value)}
              aria-expanded={megaOpen}
            >
              SHOP <ChevronDown size={14} />
            </button>

            <Link to="/shop" onClick={closeMenus}>
              CATALOG
            </Link>

            <Link to="/about" onClick={closeMenus}>
              OUR STORY
            </Link>

            <Link to="/contact" onClick={closeMenus}>
              CONTACT
            </Link>
          </nav>

          {/* HEADER ACTIONS */}

          <div className="header-actions">

            <button
              type="button"
              className="icon-button search-trigger"
              onClick={openSearch}
              aria-label="Search products"
              aria-expanded={searchOpen}
            >
              <Search size={19} />
            </button>

            {/* THEME TOGGLE - DESKTOP + MOBILE */}

            <div className="header-theme-control">
              <ThemeToggle />
            </div>

            {/* CART */}

            <button
              type="button"
              className="bag-button"
              onClick={handleCart}
              aria-label={`Open bag, ${count} items`}
            >
              <ShoppingBag size={18} />
              <span>BAG</span>
              <i>{count}</i>
            </button>

          </div>
        </div>

        {/* DESKTOP MEGA MENU */}

        <AnimatePresence>
          {megaOpen && (
            <motion.div
              className="mega-menu"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              onMouseLeave={() => setMegaOpen(false)}
            >
              <div className="mega-inner container-wide">

                <div className="mega-sidebar">
                  <span className="eyebrow">THE SHOP</span>

                  <h3>
                    FIND YOUR
                    <br />
                    <em>EDGE.</em>
                  </h3>

                  <p>
                    Explore by category or by the goal
                    you're working towards.
                  </p>

                  <Link
                    to="/shop"
                    onClick={closeMenus}
                    className="text-link"
                  >
                    SHOP EVERYTHING
                    <ArrowRight size={15} />
                  </Link>
                </div>

                <div className="mega-column">
                  <span className="mega-label">
                    SHOP BY CATEGORY
                  </span>

                  <div className="mega-links">
                    {categories.slice(0, 10).map((category) => (
                      <Link
                        key={category.id}
                        to={`/category/${category.slug}`}
                        onClick={closeMenus}
                      >
                        {category.name}
                        <ArrowRight size={13} />
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="mega-column mega-goals">
                  <span className="mega-label">SHOP BY GOAL</span>

                  {content.goals.map((goal) => (
                    <Link
                      key={goal.id}
                      to={`/goal/${goal.slug}`}
                      onClick={closeMenus}
                    >
                      {goal.name}
                      <ArrowRight size={13} />
                    </Link>
                  ))}
                </div>

                <div className="mega-column">
                  <span className="mega-label">
                    FEATURED BRANDS
                  </span>

                  {brands.slice(0, 7).map((brand) => (
                    <Link
                      key={brand.id}
                      to={`/brand/${brand.slug}`}
                      onClick={closeMenus}
                    >
                      {brand.name}
                      <ArrowRight size={13} />
                    </Link>
                  ))}
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* SEARCH PANEL */}


        {/* PREMIUM LIVE SEARCH PANEL */}

        <AnimatePresence>
          {searchOpen && (
            <motion.div
              className="search-panel"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
            >
              <div className="container-wide">

                {/* SEARCH FORM */}

                <form
                  onSubmit={submitSearch}
                  className="search-form"
                >
                  <Search size={20} />

                  <input
                    autoFocus
                    placeholder="Search protein, creatine, brands..."
                    value={query}
                    onChange={(event) =>
                      setQuery(event.target.value)
                    }
                    aria-label="Search products"
                  />

                  {query && (
                    <button
                      type="button"
                      className="search-clear-button"
                      onClick={() => setQuery('')}
                      aria-label="Clear search"
                    >
                      <X size={16} />
                    </button>
                  )}

                  <button type="submit">
                    SEARCH
                    <ArrowRight size={15} />
                  </button>

                  <button
                    type="button"
                    className="icon-button search-close-button"
                    onClick={() => setSearchOpen(false)}
                    aria-label="Close search"
                  >
                    <X size={18} />
                  </button>
                </form>

                {/* LIVE RESULTS */}

                {query.trim().length >= 2 && (
                  <div className="search-results">

                    {suggestions.length > 0 ? (
                      <>
                        <div className="search-results-heading">
                          <span>PRODUCT MATCHES</span>
                          <small>
                            {suggestions.length} RESULTS
                          </small>
                        </div>

                        <div className="search-results-grid">
                          {suggestions.map((product, index) => (
                            <motion.button
                              type="button"
                              key={product.id}
                              className="search-result-item"
                              initial={{ opacity: 0, y: 9 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{
                                duration: 0.22,
                                delay: index * 0.035,
                              }}
                              onClick={() => {
                                closeMenus();
                                setQuery('');
                                navigate(`/product/${product.slug}`);
                              }}
                            >

                              {/* PRODUCT IMAGE */}

                              <div className="search-result-image">
                                <img
                                  src={product.image || product.images?.[0]}
                                  alt={product.name}
                                  loading="lazy"
                                  onError={(event) => {
                                    const image = event.currentTarget;
                                    const fallback = product.images?.[0];

                                    if (
                                      fallback &&
                                      image.dataset.fallback !== 'used' &&
                                      image.src !== fallback
                                    ) {
                                      image.dataset.fallback = 'used';
                                      image.src = fallback;
                                    } else {
                                      image.style.visibility = 'hidden';
                                    }
                                  }}
                                />
                              </div>

                              {/* PRODUCT INFORMATION */}

                              <div className="search-result-info">

                                <span className="search-result-brand">
                                  {getBrandName(product.brandId)}
                                </span>

                                <strong className="search-result-name">
                                  {product.name}
                                </strong>

                                <span className="search-result-category">
                                  {getCategoryName(product.categoryId)}
                                  {product.weight
                                    ? ` · ${product.weight}`
                                    : ''}
                                </span>

                                <div className="search-result-price">
                                  <strong>
                                    {formatPrice(product.price)}
                                  </strong>

                                  {product.compareAtPrice &&
                                    product.compareAtPrice > product.price && (
                                      <del>
                                        {formatPrice(product.compareAtPrice)}
                                      </del>
                                    )}
                                </div>
                              </div>

                              {/* OPEN PRODUCT */}

                              <span className="search-result-arrow">
                                <ArrowRight size={17} />
                              </span>

                            </motion.button>
                          ))}
                        </div>

                        {/* VIEW ALL */}

                        <button
                          type="button"
                          className="search-view-all"
                          onClick={() => {
                            const value = query.trim();
                            closeMenus();
                            navigate(
                              `/search?q=${encodeURIComponent(value)}`
                            );
                          }}
                        >
                          VIEW ALL SEARCH RESULTS
                          <ArrowRight size={15} />
                        </button>
                      </>
                    ) : (
                      <div className="search-empty">
                        <Search size={26} />
                        <strong>NO PRODUCTS FOUND</strong>
                        <p>
                          Try another product name, category or brand.
                        </p>

                        <Link
                          to="/shop"
                          onClick={closeMenus}
                        >
                          EXPLORE ALL PRODUCTS
                          <ArrowRight size={14} />
                        </Link>
                      </div>
                    )}

                  </div>
                )}

                {/* TRENDING SEARCHES */}

                {query.trim().length < 2 && (
                  <div className="trending-searches">
                    <span>POPULAR SEARCHES</span>

                    {[
                      'Whey Protein',
                      'Creatine',
                      'Mass Gainer',
                      'Pre-Workout',
                    ].map((term) => (
                      <button
                        type="button"
                        key={term}
                        onClick={() => {
                          closeMenus();
                          navigate(
                            `/search?q=${encodeURIComponent(term)}`
                          );
                        }}
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                )}

              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* MOBILE MENU BACKDROP */}

        <AnimatePresence>
          {mobileOpen && (
            <>
              <motion.button
                type="button"
                className="mobile-nav-backdrop"
                aria-label="Close navigation"
                onClick={closeMenus}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              />

              {/* MOBILE NAVIGATION */}

              <motion.nav
                id="mobile-navigation"
                className="mobile-nav"
                aria-label="Mobile navigation"
                initial={{ opacity: 0, y: -14, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.98 }}
                transition={{
                  duration: 0.25,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >

                <div className="mobile-nav-header">
                  <div>
                    <span className="mobile-nav-kicker">
                      BHAGAT NUTRITION
                    </span>

                    <h3>
                      FIND YOUR <span>EDGE.</span>
                    </h3>
                  </div>

                  <button
                    type="button"
                    className="mobile-nav-close"
                    onClick={closeMenus}
                    aria-label="Close navigation"
                  >
                    <X size={19} />
                  </button>
                </div>

                {/* MAIN LINKS */}

                <div className="mobile-nav-primary">
                  <Link to="/" onClick={closeMenus}>
                    HOME
                    <ArrowRight size={16} />
                  </Link>

                  <Link to="/shop" onClick={closeMenus}>
                    SHOP ALL PRODUCTS
                    <ArrowRight size={16} />
                  </Link>

                  <Link to="/about" onClick={closeMenus}>
                    OUR STORY
                    <ArrowRight size={16} />
                  </Link>

                  <Link to="/contact" onClick={closeMenus}>
                    CONTACT US
                    <ArrowRight size={16} />
                  </Link>
                </div>

                {/* CATEGORY LINKS */}

                <div className="mobile-nav-categories">
                  <span className="mobile-nav-section-title">
                    SHOP BY CATEGORY
                  </span>

                  <div className="mobile-category-grid">
                    {categories.slice(0, 10).map((category) => (
                      <Link
                        key={category.id}
                        to={`/category/${category.slug}`}
                        onClick={closeMenus}
                      >
                        {category.name}
                        <ArrowRight size={12} />
                      </Link>
                    ))}
                  </div>
                </div>

                {/* MOBILE FOOTER */}

                <div className="mobile-nav-footer">
                  <div>
                    <Dumbbell size={17} />
                    <span>TRAIN WITH INTENT.</span>
                  </div>

                  <a
                    href="https://www.instagram.com/bhagatnutrition_/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Instagram size={17} />
                    INSTAGRAM
                    <ArrowRight size={13} />
                  </a>
                </div>

              </motion.nav>
            </>
          )}
        </AnimatePresence>

      </header>
    </>
  );
}
