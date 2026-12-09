import { useMemo, useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight, Check, LockKeyhole, ShieldCheck, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import site from '../data/site.json';
import { useCart } from '../context/CartContext';
import { products } from '../lib/productUtils';
import { formatPrice } from '../lib/format';
import type { CheckoutAddress } from '../lib/types';
import { buildOrderItems, submitMockOrder } from '../services/orderApi';
import { ProductImage } from '../components/ProductImage';

const emptyAddress: CheckoutAddress = { fullName: '', email: '', mobile: '', houseNumber: '', addressLine: '', landmark: '', city: '', state: '', pincode: '' };

type FieldErrors = Partial<Record<keyof CheckoutAddress, string>>;

function validateAddress(form: CheckoutAddress): FieldErrors {
  const errors: FieldErrors = {};
  if (form.fullName.trim().length < 2) errors.fullName = 'Enter your full name.';
  if (!/^[6-9]\d{9}$/.test(form.mobile.trim())) errors.mobile = 'Enter a valid 10-digit Indian mobile number.';
  if (form.houseNumber.trim().length < 1) errors.houseNumber = 'House / flat number is required.';
  if (form.addressLine.trim().length < 4) errors.addressLine = 'Enter your street, road or locality.';
  if (form.city.trim().length < 2) errors.city = 'City is required.';
  if (form.state.trim().length < 2) errors.state = 'State is required.';
  if (!/^[1-9]\d{5}$/.test(form.pincode.trim())) errors.pincode = 'Enter a valid 6-digit PIN code.';
  if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) errors.email = 'Enter a valid email address.';
  return errors;
}

export function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const [form, setForm] = useState<CheckoutAddress>(emptyAddress);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);
  const shipping = subtotal >= site.freeShippingThreshold || subtotal === 0 ? 0 : 99;
  const total = subtotal + shipping;
  const orderItems = useMemo(() => buildOrderItems(items), [items]);

  const update = (field: keyof CheckoutAddress, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateAddress(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0 || items.length === 0) return;
    setLoading(true);
    try {
      const result = await submitMockOrder({ customer: form, items: orderItems, subtotal, shipping, total, createdAt: new Date().toISOString() });
      setOrderId(result.orderId);
      clearCart();
    } catch (error) {
      console.error('Mock order submission failed:', error);
      alert('We could not process this demo order. Please check the console.');
    } finally {
      setLoading(false);
    }
  };

  if (orderId) return <main className="checkout-page container-wide"><div className="order-success"><div className="order-success-icon"><Check size={36} /></div><p className="eyebrow"><i /> MOCK ORDER RECEIVED</p><h1>YOU'RE ON<br /><em>THE LIST.</em></h1><p>Your demo order <strong>{orderId}</strong> was created successfully in the browser flow. The full payload is visible in the browser console. No payment was collected and no real order was sent to a backend.</p><Link to="/shop" className="button button-primary">BACK TO SHOP <ArrowRight size={16} /></Link></div></main>;

  if (items.length === 0) return <main className="checkout-page container-wide"><div className="empty-checkout"><div className="empty-cart-icon"><LockKeyhole size={27} /></div><h1>YOUR BAG IS EMPTY.</h1><p>Add something to your bag before moving to checkout.</p><Link to="/shop" className="button button-primary">SHOP PRODUCTS <ArrowRight size={16} /></Link></div></main>;

  return (
    <main className="checkout-page container-wide">
      <div className="checkout-topline"><Link to="/shop"><ArrowLeft size={15} /> BACK TO SHOP</Link><span><LockKeyhole size={14} /> SECURE CHECKOUT FLOW</span></div>
      <div className="checkout-grid">
        <section className="checkout-form-section"><div className="checkout-title"><span className="eyebrow"><i /> STEP 01 / DELIVERY DETAILS</span><h1>WHERE SHOULD<br /><em>WE SEND IT?</em></h1><p>Every field marked with an asterisk is required. Add a complete address so a future delivery API can process your order.</p></div>
          <form className="checkout-form" onSubmit={handleSubmit} noValidate>
            <div className="checkout-field-section"><div className="form-section-title"><span>01</span><h3>CONTACT INFORMATION</h3></div><div className="form-two-col"><label className={errors.fullName ? 'field-error' : ''}>FULL NAME *<input value={form.fullName} onChange={(event) => update('fullName', event.target.value)} placeholder="Your full name" autoComplete="name" />{errors.fullName && <small>{errors.fullName}</small>}</label><label className={errors.mobile ? 'field-error' : ''}>MOBILE NUMBER *<input value={form.mobile} onChange={(event) => update('mobile', event.target.value.replace(/\D/g, '').slice(0, 10))} placeholder="10-digit mobile number" inputMode="numeric" autoComplete="tel" />{errors.mobile && <small>{errors.mobile}</small>}</label></div><label className={errors.email ? 'field-error' : ''}>EMAIL ADDRESS (OPTIONAL)<input type="email" value={form.email} onChange={(event) => update('email', event.target.value)} placeholder="you@example.com" autoComplete="email" />{errors.email && <small>{errors.email}</small>}</label></div>
            <div className="checkout-field-section"><div className="form-section-title"><span>02</span><h3>DELIVERY ADDRESS</h3></div><label className={errors.houseNumber ? 'field-error' : ''}>HOUSE / FLAT / BUILDING NUMBER *<input value={form.houseNumber} onChange={(event) => update('houseNumber', event.target.value)} placeholder="e.g. H-24, Flat 302, Tower B" autoComplete="address-line1" />{errors.houseNumber && <small>{errors.houseNumber}</small>}</label><label className={errors.addressLine ? 'field-error' : ''}>STREET / ROAD / LOCALITY *<input value={form.addressLine} onChange={(event) => update('addressLine', event.target.value)} placeholder="Street, sector, locality" autoComplete="address-line2" />{errors.addressLine && <small>{errors.addressLine}</small>}</label><label>LANDMARK / AREA NOTE<input value={form.landmark} onChange={(event) => update('landmark', event.target.value)} placeholder="Nearby landmark (optional)" /></label><div className="form-three-col"><label className={errors.city ? 'field-error' : ''}>CITY *<input value={form.city} onChange={(event) => update('city', event.target.value)} placeholder="City" autoComplete="address-level2" />{errors.city && <small>{errors.city}</small>}</label><label className={errors.state ? 'field-error' : ''}>STATE *<input value={form.state} onChange={(event) => update('state', event.target.value)} placeholder="State" autoComplete="address-level1" />{errors.state && <small>{errors.state}</small>}</label><label className={errors.pincode ? 'field-error' : ''}>PIN CODE *<input value={form.pincode} onChange={(event) => update('pincode', event.target.value.replace(/\D/g, '').slice(0, 6))} placeholder="6 digits" inputMode="numeric" autoComplete="postal-code" />{errors.pincode && <small>{errors.pincode}</small>}</label></div><div className="country-line"><span>COUNTRY</span><strong>India</strong></div></div>
            <div className="checkout-note"><ShieldCheck size={18} /><p>Your mobile number and full address are required for order fulfilment. This prototype stores your bag locally and logs the mock order to the console.</p></div>
            <button className="button button-primary button-full checkout-submit" type="submit" disabled={loading}>{loading ? 'SUBMITTING DEMO ORDER...' : 'PLACE DEMO ORDER'} <ArrowRight size={17} /></button>
            <p className="checkout-mock-note">No payment gateway or backend is connected. This is a mock order submission only.</p>
          </form>
        </section>
        <aside className="order-summary"><div className="summary-heading"><h2>YOUR ORDER</h2><span>{items.reduce((sum, item) => sum + item.quantity, 0)} ITEMS</span></div><div className="summary-products">{items.map((item) => { const product = products.find((entry) => entry.id === item.productId); if (!product) return null; return <div className="summary-product" key={`${item.productId}-${item.variant}`}><div className="summary-product-image"><ProductImage src={product.image} alt={product.name} /></div><div><strong>{product.name}</strong><small>{item.variant} · QTY {item.quantity}</small></div><b>{formatPrice(product.price * item.quantity)}</b></div>; })}</div><div className="summary-totals"><div><span>SUBTOTAL</span><strong>{formatPrice(subtotal)}</strong></div><div><span>SHIPPING</span><strong>{shipping === 0 ? 'FREE' : formatPrice(shipping)}</strong></div><div className="summary-total"><span>TOTAL</span><strong>{formatPrice(total)}</strong></div></div><div className="summary-perks"><div><Truck size={17} /><span>Free shipping on orders above ₹{site.freeShippingThreshold.toLocaleString('en-IN')}</span></div><div><ShieldCheck size={17} /><span>Order details validated before submission</span></div></div></aside>
      </div>
    </main>
  );
}
