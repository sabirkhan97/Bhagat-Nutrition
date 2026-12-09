
import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { Link } from 'react-router-dom';

import { useCart } from '../context/CartContext';
import { products } from '../lib/productUtils';
import { formatPrice } from '../lib/format';
import { ProductImage } from './ProductImage';
import site from '../data/site.json';

export function CartDrawer() {
  const {
    items,
    subtotal,
    isOpen,
    closeCart,
    updateQuantity,
    removeItem,
  } = useCart();

  const totalQuantity = items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const threshold = Number(site.freeShippingThreshold) || 0;

  const shippingLeft = Math.max(0, threshold - subtotal);

  const shippingProgress =
    threshold > 0
      ? Math.min((subtotal / threshold) * 100, 100)
      : 100;

  // Lock background scrolling and support Escape key.
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeCart();
      }
    };

    window.addEventListener('keydown', handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, closeCart]);

  const drawer = (
    <div
      className={`cart-layer ${isOpen ? 'is-open' : ''}`}
      aria-hidden={!isOpen}
    >
      <button
        type="button"
        className="cart-backdrop"
        onClick={closeCart}
        aria-label="Close shopping bag"
        tabIndex={isOpen ? 0 : -1}
      />

      <aside
        className="cart-drawer"
        role="dialog"
        aria-modal={isOpen}
        aria-label="Shopping bag"
      >
        {/* HEADER */}
        <div className="drawer-header">
          <div className="drawer-heading">
            <span className="eyebrow">YOUR SELECTION</span>

            <h2>
              YOUR BAG
              <small>({totalQuantity})</small>
            </h2>
          </div>

          <button
            type="button"
            className="icon-button cart-close-button"
            onClick={closeCart}
            aria-label="Close cart"
            tabIndex={isOpen ? 0 : -1}
          >
            <X size={21} />
          </button>
        </div>

        {/* FREE SHIPPING PROGRESS */}
        {items.length > 0 && (
          <div className="shipping-progress">
            <div className="shipping-progress-heading">
              <p>
                {shippingLeft === 0
                  ? 'You unlocked free shipping.'
                  : `Add ${formatPrice(shippingLeft)} more for free shipping.`}
              </p>

              <span>
                {Math.round(shippingProgress)}%
              </span>
            </div>

            <div
              className="shipping-progress-track"
              role="progressbar"
              aria-valuenow={Math.round(shippingProgress)}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <span
                style={{ width: `${shippingProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* CART PRODUCTS */}
        <div className="cart-items">
          {items.length === 0 ? (
            <div className="empty-cart">
              <div className="empty-cart-icon">
                <ShoppingBag size={30} />
              </div>

              <span className="eyebrow">
                NOTHING HERE YET
              </span>

              <h3>Your bag is waiting.</h3>

              <p>
                Find the essentials that match your
                training goals.
              </p>

              <button
                type="button"
                className="button button-primary"
                onClick={closeCart}
              >
                EXPLORE SHOP
                <ArrowRight size={16} />
              </button>
            </div>
          ) : (
            items.map((item) => {
              const product = products.find(
                (candidate) => candidate.id === item.productId
              );

              if (!product) return null;

              return (
                <article
                  className="cart-item"
                  key={`${item.productId}-${item.variant}`}
                >
                  <Link
                    to={`/product/${product.slug}`}
                    onClick={closeCart}
                    className="cart-item-image"
                    tabIndex={isOpen ? 0 : -1}
                  >
                    <ProductImage
                      src={product.image}
                      alt={product.name}
                    />
                  </Link>

                  <div className="cart-item-details">
                    <div className="cart-item-top">
                      <Link
                        to={`/product/${product.slug}`}
                        onClick={closeCart}
                        tabIndex={isOpen ? 0 : -1}
                      >
                        {product.name}
                      </Link>

                      <button
                        type="button"
                        className="icon-button small"
                        onClick={() =>
                          removeItem(
                            item.productId,
                            item.variant
                          )
                        }
                        aria-label={`Remove ${product.name}`}
                        tabIndex={isOpen ? 0 : -1}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>

                    <span className="cart-variant">
                      {item.variant}
                    </span>

                    <strong className="cart-item-price">
                      {formatPrice(product.price)}
                    </strong>

                    <div className="quantity-control cart-quantity">
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        onClick={() =>
                          updateQuantity(
                            item.productId,
                            item.variant,
                            item.quantity - 1
                          )
                        }
                        tabIndex={isOpen ? 0 : -1}
                      >
                        <Minus size={13} />
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        type="button"
                        aria-label="Increase quantity"
                        onClick={() =>
                          updateQuantity(
                            item.productId,
                            item.variant,
                            item.quantity + 1
                          )
                        }
                        tabIndex={isOpen ? 0 : -1}
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>

        {/* FOOTER / CHECKOUT */}
        {items.length > 0 && (
          <div className="cart-summary">
            <div className="subtotal-row">
              <span>Subtotal</span>
              <strong>{formatPrice(subtotal)}</strong>
            </div>

            <p className="cart-tax-note">
              Shipping and taxes are calculated at the next step.
            </p>

            <Link
              to="/checkout"
              className="button button-primary button-full cart-checkout-button"
              onClick={closeCart}
              tabIndex={isOpen ? 0 : -1}
            >
              CONTINUE TO CHECKOUT
              <ArrowRight size={17} />
            </Link>

            <button
              type="button"
              className="continue-shopping"
              onClick={closeCart}
            >
              CONTINUE SHOPPING
            </button>
          </div>
        )}
      </aside>
    </div>
  );

  // Render outside the page layout to avoid ancestor
  // overflow, stacking-context and positioning issues.
  return createPortal(drawer, document.body);
}
