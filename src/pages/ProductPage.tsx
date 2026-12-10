
import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  ZoomIn,
  Zap,
} from 'lucide-react';

import {
  Link,
  useNavigate,
  useParams,
} from 'react-router-dom';

import {
  getProductBySlug,
  getBrandName,
  getCategoryName,
  products,
} from '../lib/productUtils';

import {
  formatPrice,
  discountPercent,
} from '../lib/format';

import { useCart } from '../context/CartContext';
import { ProductCard } from '../components/ProductCard';
import { SectionHeading } from '../components/SectionHeading';

export function ProductPage() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const product = slug
    ? getProductBySlug(slug)
    : undefined;

  const { addItem } = useCart();

  const [activeImage, setActiveImage] = useState(0);

  const [activeFlavor, setActiveFlavor] = useState(
    product?.flavors[0] ?? 'Standard'
  );

  const [activeSize, setActiveSize] = useState(
    product?.sizes[0] ?? 'Standard'
  );

  const [quantity, setQuantity] = useState(1);

  const [zoomOrigin, setZoomOrigin] = useState('50% 50%');

  const [detailsOpen, setDetailsOpen] = useState(true);

  const [faqOpen, setFaqOpen] = useState(0);

  /*
   * RANDOM PRODUCT RECOMMENDATIONS
   *
   * Excludes the currently opened product.
   * Shuffles the remaining catalogue.
   * Shows four different products.
   */

  const randomProducts = useMemo(() => {
    if (!product) return [];

    const availableProducts = products.filter(
      (item) => item.id !== product.id
    );

    const shuffled = [...availableProducts];

    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));

      [shuffled[i], shuffled[j]] = [
        shuffled[j],
        shuffled[i],
      ];
    }

    return shuffled.slice(0, 4);
  }, [product?.id]);

  if (!product) {
    return (
      <main className="not-found container-wide">
        <h1>PRODUCT NOT FOUND.</h1>

        <Link
          to="/shop"
          className="button button-primary"
        >
          BACK TO SHOP
          <ArrowRight size={16} />
        </Link>
      </main>
    );
  }

  const images = product.images.length
    ? product.images
    : [product.image];

  const discount = discountPercent(
    product.price,
    product.compareAtPrice
  );

  /*
   * SELECTED PRODUCT VARIANT
   */

  const selectedVariant = [
    activeSize,
    activeFlavor !== 'Unflavoured' &&
    activeFlavor !== 'Standard'
      ? activeFlavor
      : null,
  ]
    .filter(Boolean)
    .join(' · ');

  /*
   * ADD TO BAG
   */

  const add = () => {
    addItem(product, quantity, selectedVariant);
  };

  /*
   * BUY NOW
   *
   * Add selected variant to cart
   * and proceed to checkout.
   */

  const buyNow = () => {
    addItem(product, quantity, selectedVariant);
    navigate('/checkout');
  };

  return (
    <main className="product-page container-wide">

      {/* BREADCRUMBS */}

      <div className="breadcrumbs">
        <Link to="/">HOME</Link>

        <span>/</span>

        <Link to={`/category/${product.categoryId}`}>
          {getCategoryName(product.categoryId).toUpperCase()}
        </Link>

        <span>/</span>

        <b>{product.name.toUpperCase()}</b>
      </div>

      {/* PRODUCT DETAILS */}

      <div className="product-detail-grid">

        {/* PRODUCT GALLERY */}

        <div className="product-gallery">

          <div
            className="product-main-image"
            onMouseMove={(event) => {
              const rect =
                event.currentTarget.getBoundingClientRect();

              setZoomOrigin(
                `${((event.clientX - rect.left) / rect.width) * 100}% ${
                  ((event.clientY - rect.top) / rect.height) * 100
                }%`
              );
            }}
          >
            <img
              src={images[activeImage] ?? product.image}
              alt={product.name}
              loading="eager"
              style={{ transformOrigin: zoomOrigin }}
            />

            <span className="zoom-hint">
              <ZoomIn size={14} />
              HOVER TO ZOOM
            </span>

            {product.badge && (
              <span className="detail-badge">
                {product.badge}
              </span>
            )}
          </div>

          <div className="product-thumbnails">
            {images.map((image, index) => (
              <button
                key={`${image}-${index}`}
                className={
                  activeImage === index ? 'active' : ''
                }
                onClick={() => setActiveImage(index)}
                aria-label={`View product image ${index + 1}`}
              >
                <img
                  src={image}
                  alt={`${product.name} view ${index + 1}`}
                  loading="lazy"
                />
              </button>
            ))}
          </div>

        </div>

        {/* PRODUCT INFORMATION */}

        <div className="product-detail-info">

          <div className="product-detail-brand">
            <span>{getBrandName(product.brandId)}</span>

            {product.rating > 0 &&
              product.reviewCount > 0 && (
                <span className="rating-pill">
                  <Star size={14} fill="currentColor" />
                  {product.rating.toFixed(1)}
                  ({product.reviewCount} REVIEWS)
                </span>
              )}
          </div>

          <h1>{product.name}</h1>

          <p className="detail-category">
            {getCategoryName(product.categoryId)}
            <i />
            {product.weight}
          </p>

          {/* PRICE */}

          <div className="detail-price">
            <strong>{formatPrice(product.price)}</strong>

            {product.compareAtPrice && (
              <del>
                {formatPrice(product.compareAtPrice)}
              </del>
            )}

            {discount > 0 && (
              <span>SAVE {discount}%</span>
            )}
          </div>

          <p className="tax-note">
            Inclusive of all taxes · Free shipping above ₹999
          </p>

          <p className="detail-description">
            {product.description}
          </p>

          {/* FLAVOUR */}

          {product.flavors.length > 1 && (
            <div className="variant-group">
              <div className="variant-head">
                <label>CHOOSE FLAVOUR</label>
                <span>{activeFlavor}</span>
              </div>

              <div className="variant-options">
                {product.flavors.map((flavor) => (
                  <button
                    key={flavor}
                    className={
                      activeFlavor === flavor
                        ? 'selected'
                        : ''
                    }
                    onClick={() => setActiveFlavor(flavor)}
                  >
                    {activeFlavor === flavor && (
                      <Check size={13} />
                    )}
                    {flavor}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* SIZE */}

          {product.sizes.length > 1 && (
            <div className="variant-group">
              <div className="variant-head">
                <label>CHOOSE SIZE</label>
                <span>{activeSize}</span>
              </div>

              <div className="variant-options size-options">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    className={
                      activeSize === size
                        ? 'selected'
                        : ''
                    }
                    onClick={() => setActiveSize(size)}
                  >
                    {activeSize === size && (
                      <Check size={13} />
                    )}
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* QUANTITY + PURCHASE ACTIONS */}

          <div className="purchase-row">

            <div className="quantity-control detail-quantity">
              <button
                onClick={() =>
                  setQuantity((value) =>
                    Math.max(1, value - 1)
                  )
                }
                aria-label="Decrease quantity"
              >
                <Minus size={15} />
              </button>

              <span>{quantity}</span>

              <button
                onClick={() =>
                  setQuantity((value) => value + 1)
                }
                aria-label="Increase quantity"
              >
                <Plus size={15} />
              </button>
            </div>

            <button
              className="button button-primary add-detail-button"
              onClick={add}
            >
              <ShoppingBag size={17} />
              ADD TO BAG
              <ArrowRight size={16} />
            </button>

          </div>

          {/* BUY NOW */}

          <button
            type="button"
            className="buy-now-detail-button"
            onClick={buyNow}
          >
            <Zap size={17} />
            BUY NOW
            <ArrowRight size={17} />
          </button>

          <p className="buy-now-note">
            Secure checkout · Your selected quantity and variant
            will be included.
          </p>

          {/* TRUST FEATURES */}

          <div className="detail-trust-list">

            <div>
              <ShieldCheck size={18} />
              <span>
                <b>AUTHENTIC PICKS</b>
                <small>From trusted brands</small>
              </span>
            </div>

            <div>
              <Truck size={18} />
              <span>
                <b>CAREFUL DELIVERY</b>
                <small>Clear checkout details</small>
              </span>
            </div>

            <div>
              <Check size={18} />
              <span>
                <b>SHOP WITH CLARITY</b>
                <small>Product details up front</small>
              </span>
            </div>

          </div>

          {/* PRODUCT DETAILS ACCORDION */}

          <div className="product-accordion">
            <button
              onClick={() =>
                setDetailsOpen((value) => !value)
              }
              aria-expanded={detailsOpen}
            >
              <span>PRODUCT DETAILS</span>

              <ChevronDown
                className={detailsOpen ? 'rotated' : ''}
                size={17}
              />
            </button>

            {detailsOpen && (
              <div className="product-accordion-content">
                <p>{product.description}</p>

                <ul>
                  {product.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <small>
                  Always read the product packaging and follow
                  the manufacturer's directions. Product
                  information is provided for browsing convenience.
                </small>
              </div>
            )}
          </div>

          {/* DELIVERY & SUPPORT */}

          <div className="product-accordion">
            <button
              onClick={() =>
                setFaqOpen(faqOpen === 0 ? -1 : 0)
              }
              aria-expanded={faqOpen === 0}
            >
              <span>DELIVERY & SUPPORT</span>

              <ChevronDown
                className={faqOpen === 0 ? 'rotated' : ''}
                size={17}
              />
            </button>

            {faqOpen === 0 && (
              <div className="product-accordion-content">
                <p>
                  Enter your complete address and mobile number
                  at checkout. For product questions, reach out
                  through the WhatsApp support link or Contact page.
                </p>

                <Link to="/contact" className="text-link">
                  CONTACT US
                  <ArrowRight size={14} />
                </Link>
              </div>
            )}
          </div>

        </div>
      </div>

      {/* RANDOM PRODUCTS SECTION */}

      {randomProducts.length > 0 && (
        <section className="related-products section-shell random-products-section">

          <div className="random-products-heading">
            <SectionHeading
              eyebrow="PICKED FOR YOU"
              title="DISCOVER MORE."
            />

            <Link to="/shop" className="random-view-all">
              VIEW ALL PRODUCTS
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="product-grid">
            {randomProducts.map((item, index) => (
              <ProductCard
                key={item.id}
                product={item}
                index={index}
              />
            ))}
          </div>

        </section>
      )}

    </main>
  );
}
