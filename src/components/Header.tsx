import { useMemo, useState, type FormEvent } from 'react';
import { ArrowRight, ChevronDown, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import categories from '../data/categories.json';
import brands from '../data/brands.json';
import content from '../data/content.json';
import { useCart } from '../context/CartContext';
import { ThemeToggle } from './ThemeToggle';
import { BrandLogo } from './BrandLogo';
import { products } from '../lib/productUtils';

export function Header() {
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const { count, openCart } = useCart();
  const navigate = useNavigate();
  const suggestions = useMemo(() => query.trim().length < 2 ? [] : products.filter((product) => product.name.toLowerCase().includes(query.toLowerCase()) || product.tags.some((tag) => tag.includes(query.toLowerCase()))).slice(0, 4), [query]);

  const submitSearch = (event: FormEvent) => {
    event.preventDefault();
    const value = query.trim();
    if (value) navigate(`/search?q=${encodeURIComponent(value)}`);
    setSearchOpen(false); setMobileOpen(false);
  };

  const closeMenus = () => { setMegaOpen(false); setMobileOpen(false); setSearchOpen(false); };

  return (
    <>
      <div className="announcement-bar"><div className="announcement-track"><span>{Array.from({ length: 4 }, (_, index) => <b key={index}>✦ AUTHENTICITY MATTERS / NO COMPROMISES / TRAIN WITH INTENT /</b>)}</span></div></div>
      <header className="site-header">
        <div className="header-main container-wide">
          <button className="mobile-menu-button icon-button" onClick={() => setMobileOpen((value) => !value)} aria-label="Toggle menu">{mobileOpen ? <X /> : <Menu />}</button>
          <Link to="/" className="brand-lockup" onClick={closeMenus}><BrandLogo /></Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            <Link to="/" onClick={closeMenus}>HOME</Link>
            <button className={`nav-shop-trigger ${megaOpen ? 'active' : ''}`} onMouseEnter={() => setMegaOpen(true)} onClick={() => setMegaOpen((value) => !value)} aria-expanded={megaOpen}>SHOP <ChevronDown size={14} /></button>
            <Link to="/shop" onClick={closeMenus}>CATALOG</Link>
            <Link to="/about" onClick={closeMenus}>OUR STORY</Link>
            <Link to="/contact" onClick={closeMenus}>CONTACT</Link>
          </nav>
          <div className="header-actions">
            <button className="icon-button search-trigger" onClick={() => { setSearchOpen((value) => !value); setMegaOpen(false); }} aria-label="Search"><Search size={19} /></button>
            <ThemeToggle />
            <button className="bag-button" onClick={openCart} aria-label={`Open bag, ${count} items`}><ShoppingBag size={18} /><span>BAG</span><i>{count}</i></button>
          </div>
        </div>

        {megaOpen && <div className="mega-menu" onMouseLeave={() => setMegaOpen(false)}>
          <div className="mega-inner container-wide">
            <div className="mega-sidebar"><span className="eyebrow">THE SHOP</span><h3>FIND YOUR<br /><em>EDGE.</em></h3><p>Explore by category or by the goal you're working towards.</p><Link to="/shop" onClick={closeMenus} className="text-link">SHOP EVERYTHING <ArrowRight size={15} /></Link></div>
            <div className="mega-column"><span className="mega-label">SHOP BY CATEGORY</span><div className="mega-links">{categories.slice(0, 10).map((category) => <Link key={category.id} to={`/category/${category.slug}`} onClick={closeMenus}>{category.name}<ArrowRight size={13} /></Link>)}</div></div>
            <div className="mega-column mega-goals"><span className="mega-label">SHOP BY GOAL</span>{content.goals.map((goal) => <Link key={goal.id} to={`/goal/${goal.slug}`} onClick={closeMenus}>{goal.name}<ArrowRight size={13} /></Link>)}</div>
            <div className="mega-column"><span className="mega-label">FEATURED BRANDS</span>{brands.slice(0, 7).map((brand) => <Link key={brand.id} to={`/brand/${brand.slug}`} onClick={closeMenus}>{brand.name}<ArrowRight size={13} /></Link>)}</div>
          </div>
        </div>}

        {searchOpen && <div className="search-panel"><div className="container-wide"><form onSubmit={submitSearch} className="search-form"><Search size={20} /><input autoFocus placeholder="Search protein, creatine, brands..." value={query} onChange={(event) => setQuery(event.target.value)} /><button type="submit">SEARCH <ArrowRight size={15} /></button><button type="button" className="icon-button" onClick={() => setSearchOpen(false)} aria-label="Close search"><X size={18} /></button></form>{suggestions.length > 0 && <div className="search-suggestions">{suggestions.map((product) => <button key={product.id} onClick={() => { navigate(`/product/${product.slug}`); setSearchOpen(false); }}><span>{product.name}</span><ArrowRight size={14} /></button>)}</div>}{query.length === 0 && <div className="trending-searches"><span>POPULAR SEARCHES</span>{['Whey Protein', 'Creatine', 'Mass Gainer', 'Pre-Workout'].map((term) => <button key={term} onClick={() => { setQuery(term); navigate(`/search?q=${encodeURIComponent(term)}`); setSearchOpen(false); }}>{term}</button>)}</div>}</div></div>}

        {mobileOpen && <div className="mobile-nav"><Link to="/shop" onClick={closeMenus}>Shop all <ArrowRight size={16} /></Link>{categories.map((category) => <Link key={category.id} to={`/category/${category.slug}`} onClick={closeMenus}>{category.name}</Link>)}<Link to="/about" onClick={closeMenus}>Our story</Link><Link to="/contact" onClick={closeMenus}>Contact</Link></div>}
      </header>
    </>
  );
}
