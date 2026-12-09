import { ArrowUpRight, Heart, ShoppingBag, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import type { Product } from '../lib/types';
import { formatPrice, discountPercent } from '../lib/format';
import { getBrandName, getCategoryName } from '../lib/productUtils';
import { useCart } from '../context/CartContext';
import { ProductImage } from './ProductImage';

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { addItem } = useCart();
  const [saved, setSaved] = useState(false);
  const discount = discountPercent(product.price, product.compareAtPrice);

  return (
    <article className="product-card" style={{ animationDelay: `${Math.min(index * 45, 300)}ms` }}>
      <div className="product-card-media">
        <Link to={`/product/${product.slug}`} aria-label={`View ${product.name}`}>
          <ProductImage src={product.image} hoverSrc={product.imageHover} alt={product.name} />
        </Link>
        <div className="product-card-badges">
          {product.badge && <span className="product-badge">{product.badge}</span>}
          {discount > 0 && <span className="discount-badge">-{discount}%</span>}
        </div>
        <button className={`save-product ${saved ? 'is-saved' : ''}`} aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'} onClick={() => setSaved((value) => !value)}>
          <Heart size={17} fill={saved ? 'currentColor' : 'none'} />
        </button>
        <button className="quick-add" onClick={() => addItem(product, 1, product.sizes[0] ?? 'Standard')}>
          <ShoppingBag size={16} /> QUICK ADD <ArrowUpRight size={14} />
        </button>
      </div>
      <div className="product-card-info">
        <div className="product-meta"><span>{getBrandName(product.brandId)}</span><span>{getCategoryName(product.categoryId)}</span></div>
        <Link to={`/product/${product.slug}`} className="product-name">{product.name}</Link>
        {product.rating > 0 && product.reviewCount > 0 && <div className="product-rating"><Star size={13} fill="currentColor" /><strong>{product.rating.toFixed(1)}</strong><span>({product.reviewCount})</span></div>}
        <div className="product-price-row">
          <strong>{formatPrice(product.price)}</strong>
          {product.compareAtPrice && product.compareAtPrice > product.price && <del>{formatPrice(product.compareAtPrice)}</del>}
        </div>
      </div>
    </article>
  );
}
