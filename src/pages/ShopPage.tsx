import { useEffect, useMemo, useState } from 'react';
import { Filter, Search, SlidersHorizontal, X } from 'lucide-react';
import { useLocation, useParams, useSearchParams } from 'react-router-dom';
import categories from '../data/categories.json';
import brands from '../data/brands.json';
import content from '../data/content.json';
import { products } from '../lib/productUtils';
import { ProductCard } from '../components/ProductCard';
import { BrandLogo } from '../components/BrandLogo';

export function ShopPage() {
  const { categorySlug, goalSlug, brandSlug } = useParams();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const queryFromUrl = searchParams.get('q') ?? '';
  const [search, setSearch] = useState(queryFromUrl);
  const [selectedBrands, setSelectedBrands] = useState<string[]>(brandSlug ? [brands.find((brand) => brand.slug === brandSlug)?.id ?? ''] : []);
  const [selectedCategories, setSelectedCategories] = useState<string[]>(categorySlug ? [categories.find((category) => category.slug === categorySlug)?.id ?? ''] : []);
  const [sort, setSort] = useState(searchParams.get('sort') ?? 'featured');
  const [maxPrice, setMaxPrice] = useState(20000);
  const [onlyInStock, setOnlyInStock] = useState(true);
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    setSearch(queryFromUrl);
    setSelectedBrands(brandSlug ? [brands.find((brand) => brand.slug === brandSlug)?.id ?? ''] : []);
    setSelectedCategories(categorySlug ? [categories.find((category) => category.slug === categorySlug)?.id ?? ''] : []);
    if (!brandSlug && !categorySlug) setSelectedCategories([]);
  }, [queryFromUrl, categorySlug, brandSlug, location.pathname]);

  const activeGoal = goalSlug ? content.goals.find((goal) => goal.slug === goalSlug) : undefined;
  const activeCategory = categorySlug ? categories.find((category) => category.slug === categorySlug) : undefined;
  const activeBrand = brandSlug ? brands.find((brand) => brand.slug === brandSlug) : undefined;

  const filtered = useMemo(() => {
    const normalized = search.trim().toLowerCase();
    const list = products.filter((product) => {
      const productBrand = brands.find((brand) => brand.id === product.brandId)?.name ?? '';
      const text = `${product.name} ${productBrand} ${product.tags.join(' ')}`.toLowerCase();
      const matchesSearch = !normalized || text.includes(normalized);
      const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(product.categoryId);
      const matchesBrand = selectedBrands.length === 0 || selectedBrands.includes(product.brandId);
      const matchesGoal = !activeGoal || product.goalIds.includes(activeGoal.id);
      const matchesPrice = product.price <= maxPrice;
      const matchesStock = !onlyInStock || product.stock;
      return matchesSearch && matchesCategory && matchesBrand && matchesGoal && matchesPrice && matchesStock;
    });
    return [...list].sort((a, b) => {
      if (sort === 'price-low') return a.price - b.price;
      if (sort === 'price-high') return b.price - a.price;
      if (sort === 'rating') return b.rating - a.rating;
      if (sort === 'newest') return Number(b.newArrival) - Number(a.newArrival);
      if (sort === 'name') return a.name.localeCompare(b.name);
      return Number(b.featured) - Number(a.featured) || b.reviewCount - a.reviewCount;
    });
  }, [search, selectedCategories, selectedBrands, activeGoal, maxPrice, onlyInStock, sort]);

  const toggleValue = (value: string, values: string[], setter: (next: string[]) => void) => setter(values.includes(value) ? values.filter((item) => item !== value) : [...values, value]);
  const clearFilters = () => { setSelectedCategories([]); setSelectedBrands([]); setMaxPrice(20000); setOnlyInStock(false); setSearch(''); };
  const title = activeCategory?.name ?? activeGoal?.name ?? activeBrand?.name ?? (queryFromUrl ? `SEARCH: ${queryFromUrl}` : 'THE FULL COLLECTION');
  const subtitle = activeCategory?.description ?? activeGoal?.description ?? activeBrand?.description ?? 'Find your next training essential. Filter by category, brand or price.';

  return (
    <main className="shop-page">
      <section className="shop-hero"><div className="container-wide shop-hero-inner"><div><span className="eyebrow"><i /> SHOP / BHAGAT NUTRITION</span><h1>{title}</h1><p>{subtitle}</p><div className="shop-hero-meta"><span>CURATED SPORTS NUTRITION</span><span>AUTHENTIC BRANDS</span><span>{products.length}+ PRODUCTS IN THIS DEMO</span></div></div><div className="shop-hero-art"><span>BN / 01</span><BrandLogo /></div></div></section>
      <div className="container-wide shop-layout">
        <aside className={`shop-filters ${filtersOpen ? 'filters-open' : ''}`}>
          <div className="filter-head"><h3><SlidersHorizontal size={18} /> FILTERS</h3><button onClick={clearFilters}>CLEAR ALL</button><button className="filter-close icon-button" onClick={() => setFiltersOpen(false)} aria-label="Close filters"><X size={18} /></button></div>
          <div className="filter-group"><h4>CATEGORIES</h4>{categories.map((category) => <label key={category.id}><input type="checkbox" checked={selectedCategories.includes(category.id)} onChange={() => toggleValue(category.id, selectedCategories, setSelectedCategories)} /><span>{category.name}</span><small>{products.filter((product) => product.categoryId === category.id).length}</small></label>)}</div>
          <div className="filter-group"><h4>BRANDS</h4>{brands.map((brand) => <label key={brand.id}><input type="checkbox" checked={selectedBrands.includes(brand.id)} onChange={() => toggleValue(brand.id, selectedBrands, setSelectedBrands)} /><span>{brand.name}</span><small>{products.filter((product) => product.brandId === brand.id).length}</small></label>)}</div>
          <div className="filter-group"><div className="filter-row"><h4>MAX PRICE</h4><strong>₹{maxPrice.toLocaleString('en-IN')}</strong></div><input className="price-range" type="range" min="500" max="20000" step="250" value={maxPrice} onChange={(event) => setMaxPrice(Number(event.target.value))} /><div className="range-labels"><span>₹500</span><span>₹20,000+</span></div></div>
          <div className="filter-group filter-stock"><label><input type="checkbox" checked={onlyInStock} onChange={(event) => setOnlyInStock(event.target.checked)} /><span>Show in-stock products only</span></label></div>
          {activeGoal && <div className="filter-note"><strong>GOAL FILTER ACTIVE</strong><p>{activeGoal.name}: products tagged for this goal are shown.</p><button onClick={() => window.location.assign('/shop')}>REMOVE GOAL</button></div>}
        </aside>
        <section className="shop-results">
          <div className="shop-toolbar"><div><span className="result-count">{filtered.length} PRODUCTS</span><span className="result-note"> / PICK YOUR NEXT ESSENTIAL</span></div><div className="shop-toolbar-actions"><label className="sort-select"><span>SORT BY</span><select value={sort} onChange={(event) => setSort(event.target.value)}><option value="featured">Featured</option><option value="newest">Newest</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="rating">Top rated</option><option value="name">Name A–Z</option></select></label><button className="mobile-filter-button" onClick={() => setFiltersOpen(true)}><Filter size={16} /> FILTERS</button></div></div>
          <form className="shop-search" onSubmit={(event) => event.preventDefault()}><Search size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search products, brands or tags..." />{search && <button type="button" onClick={() => setSearch('')} aria-label="Clear search"><X size={15} /></button>}</form>
          <div className="active-filter-row">{selectedCategories.map((id) => <button key={id} onClick={() => setSelectedCategories((items) => items.filter((item) => item !== id))}>{categories.find((category) => category.id === id)?.name} <X size={12} /></button>)}{selectedBrands.map((id) => <button key={id} onClick={() => setSelectedBrands((items) => items.filter((item) => item !== id))}>{brands.find((brand) => brand.id === id)?.name} <X size={12} /></button>)}{search && <button onClick={() => setSearch('')}>“{search}” <X size={12} /></button>}</div>
          {filtered.length ? <div className="product-grid shop-product-grid">{filtered.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}</div> : <div className="no-results"><div><Search size={28} /></div><h3>NO PRODUCTS FOUND.</h3><p>Try another search or clear a few filters to see more options.</p><button className="button button-primary" onClick={clearFilters}>CLEAR FILTERS</button></div>}
        </section>
      </div>
    </main>
  );
}
