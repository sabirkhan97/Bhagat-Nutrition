import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Headphones,
  LocateFixed,
  Loader2,
  LockKeyhole,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { Link } from 'react-router-dom';

import site from '../data/site.json';
import { useCart } from '../context/CartContext';
import { products } from '../lib/productUtils';
import { formatPrice } from '../lib/format';
import type { CheckoutAddress } from '../lib/types';
import { ProductImage } from '../components/ProductImage';

import './CheckoutPage.css';

const SAVED_ADDRESS_KEY = 'bhagat_saved_checkout_address';

const emptyAddress: CheckoutAddress = {
  fullName: '',
  email: '',
  mobile: '',
  houseNumber: '',
  addressLine: '',
  landmark: '',
  city: '',
  state: '',
  pincode: '',
};

type FieldErrors = Partial<Record<keyof CheckoutAddress, string>>;

type StateOption = {
  name: string;
  state_code?: string;
};

// These keep the state selector usable even if the remote API is unavailable.
const FALLBACK_INDIAN_STATES: StateOption[] = [
  'Andaman and Nicobar Islands',
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chandigarh',
  'Chhattisgarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jammu and Kashmir',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Ladakh',
  'Lakshadweep',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Puducherry',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
].map((name) => ({ name }));

type ApiResponse = {
  error?: boolean;
  msg?: string;
  data?: unknown;
};

type ReverseGeocodeResponse = {
  address?: Record<string, string | undefined>;
  display_name?: string;
  licence?: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function getSavedAddress(): CheckoutAddress | null {
  try {
    const saved = localStorage.getItem(SAVED_ADDRESS_KEY);

    if (!saved) return null;

    const parsed: unknown = JSON.parse(saved);

    if (!isRecord(parsed)) return null;

    return {
      fullName: typeof parsed.fullName === 'string' ? parsed.fullName : '',
      email: typeof parsed.email === 'string' ? parsed.email : '',
      mobile: typeof parsed.mobile === 'string' ? parsed.mobile : '',
      houseNumber: typeof parsed.houseNumber === 'string' ? parsed.houseNumber : '',
      addressLine: typeof parsed.addressLine === 'string' ? parsed.addressLine : '',
      landmark: typeof parsed.landmark === 'string' ? parsed.landmark : '',
      city: typeof parsed.city === 'string' ? parsed.city : '',
      state: typeof parsed.state === 'string' ? parsed.state : '',
      pincode: typeof parsed.pincode === 'string' ? parsed.pincode : '',
    };
  } catch {
    return null;
  }
}

function validateAddress(form: CheckoutAddress): FieldErrors {
  const errors: FieldErrors = {};

  if (form.fullName.trim().length < 2) {
    errors.fullName = 'Enter your full name.';
  }

  if (!/^[6-9]\d{9}$/.test(form.mobile.trim())) {
    errors.mobile = 'Enter a valid 10-digit Indian mobile number.';
  }

  if (form.addressLine.trim().length < 4) {
    errors.addressLine = 'Enter your street, road or locality.';
  }

  if (form.city.trim().length < 2) {
    errors.city = 'Select or enter your city.';
  }

  if (form.state.trim().length < 2) {
    errors.state = 'Select or enter your state.';
  }

  if (!/^[1-9]\d{5}$/.test(form.pincode.trim())) {
    errors.pincode = 'Enter a valid 6-digit PIN code.';
  }

  if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Enter a valid email address.';
  }

  return errors;
}

export function CheckoutPage() {
  const { items, subtotal } = useCart();

  // Saved address
  const [savedAddress] = useState<CheckoutAddress | null>(() =>
    getSavedAddress()
  );

  const [form, setForm] = useState<CheckoutAddress>(
    () => savedAddress ?? { ...emptyAddress }
  );

  const [showSavedAddressPrompt, setShowSavedAddressPrompt] = useState(
    Boolean(savedAddress)
  );

  // Validation and WhatsApp handoff state
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitError, setSubmitError] = useState('');
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);
  const [whatsappNotice, setWhatsappNotice] = useState('');

  // Location states
  const [states, setStates] = useState<StateOption[]>(FALLBACK_INDIAN_STATES);
  const [cities, setCities] = useState<string[]>([]);

  const [statesLoading, setStatesLoading] = useState(false);
  const [citiesLoading, setCitiesLoading] = useState(false);

  const [statesError, setStatesError] = useState('');
  const [citiesError, setCitiesError] = useState('');

  const [locationLoading, setLocationLoading] = useState(false);
  const [locationMessage, setLocationMessage] = useState('');
  const [locationMessageType, setLocationMessageType] =
    useState<'success' | 'error' | 'info'>('info');

  const [locationAttribution, setLocationAttribution] = useState(false);

  const shipping =
    subtotal >= site.freeShippingThreshold || subtotal === 0 ? 0 : 99;

  const total = subtotal + shipping;

  // -----------------------------------------
  // UPDATE FORM FIELD
  // -----------------------------------------

  const update = (field: keyof CheckoutAddress, value: string) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));

    setErrors((current) => ({
      ...current,
      [field]: undefined,
    }));

    setSubmitError('');
  };

  const handleStateChange = (value: string) => {
    setForm((current) => ({
      ...current,
      state: value,
      city: '',
    }));

    setErrors((current) => ({
      ...current,
      state: undefined,
      city: undefined,
    }));

    setSubmitError('');
  };

  // -----------------------------------------
  // LOAD INDIAN STATES
  // -----------------------------------------

  useEffect(() => {
    const controller = new AbortController();

    const loadStates = async () => {
      setStatesLoading(true);
      setStatesError('');

      try {
        const response = await fetch(
          'https://countriesnow.space/api/v0.1/countries/states',
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              country: 'India',
            }),
            signal: controller.signal,
          }
        );

        if (!response.ok) {
          throw new Error('Unable to fetch states.');
        }

        const result = (await response.json()) as ApiResponse;

        if (result.error) {
          throw new Error(result.msg || 'States API failed.');
        }

        const data = result.data;

        const rawStates = Array.isArray(data)
          ? data
          : isRecord(data) && Array.isArray(data.states)
            ? data.states
            : [];

        const parsedStates = rawStates
          .map((item): StateOption | null => {
            if (typeof item === 'string') {
              return { name: item };
            }

            if (isRecord(item) && typeof item.name === 'string') {
              return {
                name: item.name,
                state_code:
                  typeof item.state_code === 'string'
                    ? item.state_code
                    : undefined,
              };
            }

            return null;
          })
          .filter((item): item is StateOption => item !== null)
          .sort((a, b) => a.name.localeCompare(b.name));

        if (parsedStates.length === 0) {
          throw new Error('No states were returned.');
        }

        setStates(parsedStates);
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error('States API error:', error);
          setStatesError('Live state list is unavailable. Showing the built-in state list instead.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setStatesLoading(false);
        }
      }
    };

    void loadStates();

    return () => controller.abort();
  }, []);

  // -----------------------------------------
  // LOAD CITIES WHEN STATE CHANGES
  // -----------------------------------------

  useEffect(() => {
    const selectedState = form.state.trim();

    if (!selectedState) {
      setCities([]);
      setCitiesError('');
      setCitiesLoading(false);
      return;
    }

    const controller = new AbortController();

    const loadCities = async () => {
      setCities([]);
      setCitiesError('');
      setCitiesLoading(true);

      try {
        const response = await fetch(
          'https://countriesnow.space/api/v0.1/countries/state/cities',
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              country: 'India',
              state: selectedState,
            }),
            signal: controller.signal,
          }
        );

        if (!response.ok) {
          throw new Error('Unable to fetch cities.');
        }

        const result = (await response.json()) as ApiResponse;

        if (result.error) {
          throw new Error(result.msg || 'Cities API failed.');
        }

        let rawCities: unknown[] = [];

        if (Array.isArray(result.data)) {
          rawCities = result.data;
        } else if (isRecord(result.data)) {
          if (Array.isArray(result.data.cities)) {
            rawCities = result.data.cities;
          } else if (Array.isArray(result.data.city)) {
            rawCities = result.data.city;
          }
        }

        const parsedCities = [
          ...new Set(
            rawCities.filter(
              (city): city is string =>
                typeof city === 'string' && city.trim().length > 0
            )
          ),
        ].sort((a, b) => a.localeCompare(b));

        if (parsedCities.length === 0) {
          throw new Error('No cities returned for this state.');
        }

        setCities(parsedCities);
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error('Cities API error:', error);
          setCitiesError('City list unavailable. You can enter your city manually.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setCitiesLoading(false);
        }
      }
    };

    void loadCities();

    return () => controller.abort();
  }, [form.state]);

  // -----------------------------------------
  // DETECT CURRENT LOCATION
  // -----------------------------------------

  const detectCurrentLocation = () => {
    setLocationMessage('');
    setSubmitError('');

    if (!navigator.geolocation) {
      setLocationMessageType('error');
      setLocationMessage(
        'Your browser does not support location detection. Please enter your address manually.'
      );
      return;
    }

    if (!window.isSecureContext) {
      setLocationMessageType('error');
      setLocationMessage(
        'Location detection requires HTTPS or localhost. Please open the secure website.'
      );
      return;
    }

    setLocationLoading(true);
    setLocationMessageType('info');
    setLocationMessage('Getting your current location...');

    navigator.geolocation.getCurrentPosition(
      (position) => {
        void (async () => {
          try {
            const { latitude, longitude } = position.coords;

            const url = new URL(
              'https://nominatim.openstreetmap.org/reverse'
            );

            url.searchParams.set('format', 'jsonv2');
            url.searchParams.set('lat', String(latitude));
            url.searchParams.set('lon', String(longitude));
            url.searchParams.set('addressdetails', '1');
            url.searchParams.set('zoom', '18');

            const response = await fetch(url.toString(), {
              headers: {
                Accept: 'application/json',
              },
            });

            if (!response.ok) {
              throw new Error('Could not convert coordinates into an address.');
            }

            const result =
              (await response.json()) as ReverseGeocodeResponse;

            const address = result.address ?? {};

            if (
              address.country_code &&
              address.country_code.toLowerCase() !== 'in'
            ) {
              throw new Error(
                'This checkout currently supports delivery addresses in India only.'
              );
            }

            const road =
              address.road ||
              address.residential ||
              address.pedestrian ||
              address.footway ||
              '';

            const locality =
              address.neighbourhood ||
              address.suburb ||
              address.quarter ||
              address.city_district ||
              '';

            const city =
              address.city ||
              address.town ||
              address.village ||
              address.municipality ||
              address.city_district ||
              '';

            const detectedAddressLine = [
              road,
              locality,
            ]
              .filter(Boolean)
              .filter((value, index, array) => array.indexOf(value) === index)
              .join(', ');

            setForm((current) => ({
              ...current,
              houseNumber:
                address.house_number || current.houseNumber,

              addressLine:
                detectedAddressLine || current.addressLine,

              landmark:
                address.amenity ||
                address.building ||
                current.landmark,

              city: city || current.city,
              state: address.state || current.state,
              pincode: address.postcode || current.pincode,
            }));

            setErrors({});
            setLocationMessageType('success');
            setLocationMessage(
              'Location detected. Please verify your address and complete any missing details.'
            );
            setLocationAttribution(true);
          } catch (error) {
            console.error('Reverse geocoding error:', error);
            setLocationMessageType('error');
            setLocationMessage(
              error instanceof Error
                ? error.message
                : 'Unable to find your address. Please enter it manually.'
            );
          } finally {
            setLocationLoading(false);
          }
        })();
      },
      (error) => {
        setLocationLoading(false);
        setLocationMessageType('error');

        if (error.code === error.PERMISSION_DENIED) {
          setLocationMessage(
            'Location permission was denied. Allow location access in your browser or enter your address manually.'
          );
        } else if (error.code === error.TIMEOUT) {
          setLocationMessage(
            'Location request timed out. Please try again or enter your address manually.'
          );
        } else {
          setLocationMessage(
            'Unable to detect your location. Please enter your address manually.'
          );
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 60000,
      }
    );
  };

  // -----------------------------------------
  // HANDLE SAVED ADDRESS
  // -----------------------------------------

  const useSavedAddress = () => {
    setShowSavedAddressPrompt(false);
    setLocationMessageType('success');
    setLocationMessage('Your saved delivery address will be used.');
  };

  const updateSavedAddress = () => {
    setShowSavedAddressPrompt(false);
    setLocationMessageType('info');
    setLocationMessage(
      'Update any address field below. Your changes will be saved after checkout.'
    );
  };

  // -----------------------------------------
  // PLACE ORDER
  // -----------------------------------------

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setSubmitError('');
    setWhatsappNotice('');
    setWhatsappUrl(null);

    const cleanedForm: CheckoutAddress = {
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      mobile: form.mobile.trim(),
      houseNumber: form.houseNumber.trim(),
      addressLine: form.addressLine.trim(),
      landmark: form.landmark.trim(),
      city: form.city.trim(),
      state: form.state.trim(),
      pincode: form.pincode.trim(),
    };

    const nextErrors = validateAddress(cleanedForm);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0 || items.length === 0) {
      return;
    }

    // site.phone must be the active Bhagat Nutrition WhatsApp number.
    // Country code 91 is added automatically when only 10 digits are provided.
    let businessWhatsAppNumber = String(site.phone ?? '').replace(/\D/g, '');

    if (businessWhatsAppNumber.length === 10) {
      businessWhatsAppNumber = `91${businessWhatsAppNumber}`;
    } else if (businessWhatsAppNumber.startsWith('0')) {
      businessWhatsAppNumber = businessWhatsAppNumber.replace(/^0+/, '');
      if (businessWhatsAppNumber.length === 10) {
        businessWhatsAppNumber = `91${businessWhatsAppNumber}`;
      }
    }

    if (!/^\d{11,15}$/.test(businessWhatsAppNumber)) {
      setSubmitError(
        'The store WhatsApp number is not configured correctly. Please update the phone number in site.json.'
      );
      return;
    }

    const orderReference = `BN-${Date.now()}`;

    const productLines = items.map((item, index) => {
      const product = products.find(
        (entry) => entry.id === item.productId
      );

      const productName = product?.name ?? String(item.productId);
      const quantity = Number(item.quantity) || 0;
      const unitPrice = Number(product?.price ?? 0);
      const lineTotal = unitPrice * quantity;

      return [
        `${index + 1}. ${productName}`,
        `   Variant: ${item.variant || 'Standard'}`,
        `   Quantity: ${quantity}`,
        `   Price: ${formatPrice(lineTotal)}`,
      ].join('\n');
    });

    const fullAddress = [
      cleanedForm.houseNumber,
      cleanedForm.addressLine,
      cleanedForm.landmark,
      cleanedForm.city,
      cleanedForm.state,
      cleanedForm.pincode,
      'India',
    ]
      .filter(Boolean)
      .join(', ');

    const message = [
      '*NEW ORDER REQUEST | BHAGAT NUTRITION*',
      '',
      `Order Reference: ${orderReference}`,
      `Date: ${new Date().toLocaleString('en-IN')}`,
      '',
      '*CUSTOMER DETAILS*',
      `Name: ${cleanedForm.fullName}`,
      `Mobile: ${cleanedForm.mobile}`,
      `Email: ${cleanedForm.email || 'Not provided'}`,
      `Delivery Address: ${fullAddress}`,
      '',
      '*PRODUCT DETAILS*',
      ...productLines,
      '',
      '*PAYMENT SUMMARY*',
      `Subtotal: ${formatPrice(subtotal)}`,
      `Shipping: ${shipping === 0 ? 'FREE' : formatPrice(shipping)}`,
      `Total: ${formatPrice(total)}`,
      'Payment Method: Cash on Delivery',
      '',
      'Please confirm the availability and delivery of this order.',
    ].join('\n');

    const nextWhatsappUrl =
      `https://wa.me/${businessWhatsAppNumber}?text=${encodeURIComponent(message)}`;

    // Keep the delivery address for the customer's next visit.
    try {
      localStorage.setItem(
        SAVED_ADDRESS_KEY,
        JSON.stringify(cleanedForm)
      );
    } catch (storageError) {
      console.warn('Could not save address locally:', storageError);
    }

    setWhatsappUrl(nextWhatsappUrl);

    // Open WhatsApp directly from the customer's submit action.
    const whatsappWindow = window.open(nextWhatsappUrl, '_blank');

    if (whatsappWindow) {
      // Prevent the opened page from controlling this website's tab.
      whatsappWindow.opener = null;
      setWhatsappNotice(
        'WhatsApp opened with your order details. Review the message and press Send in WhatsApp to place your order.'
      );
    } else {
      setWhatsappNotice(
        'Your order message is ready. Your browser blocked the new tab, so use the button below to open WhatsApp.'
      );
    }
  };

  // -----------------------------------------
  // EMPTY CART
  // -----------------------------------------

  if (items.length === 0) {
    return (
      <main className="checkout-page checkout-status-page container-wide">
        <div className="checkout-status-card empty-checkout">
          <div className="checkout-status-icon">
            <LockKeyhole size={28} />
          </div>

          <h1>YOUR BAG IS EMPTY.</h1>

          <p className="checkout-status-description">
            Add something to your bag before moving to checkout.
          </p>

          <Link to="/shop" className="checkout-primary-button">
            SHOP PRODUCTS <ArrowRight size={17} />
          </Link>
        </div>
      </main>
    );
  }

  // -----------------------------------------
  // MAIN CHECKOUT
  // -----------------------------------------

  return (
    <main className="checkout-page container-wide">

      {/* TOP BAR */}

      <div className="checkout-topline">
        <Link to="/shop">
          <ArrowLeft size={15} />
          BACK TO SHOP
        </Link>

        <span>
          <LockKeyhole size={14} />
          SECURE CHECKOUT
        </span>
      </div>

      <div className="checkout-grid">

        {/* LEFT: CHECKOUT FORM */}

        <section className="checkout-form-section">

          <div className="checkout-title">
            <span className="checkout-eyebrow">
              <i />
              STEP 01 / DELIVERY DETAILS
            </span>

            <h1>
              WHERE SHOULD
              <br />
              <em>WE SEND IT?</em>
            </h1>

            <p>
              Add your delivery information. Use your current
              location to fill the address automatically.
            </p>
          </div>

          {/* SAVED ADDRESS PROMPT */}

          {showSavedAddressPrompt && savedAddress && (
            <div className="saved-address-notice">
              <div className="saved-address-icon">
                <MapPin size={21} />
              </div>

              <div className="saved-address-content">
                <strong>YOUR ADDRESS IS SAVED</strong>

                <p>
                  {[
                    savedAddress.houseNumber,
                    savedAddress.addressLine,
                    savedAddress.landmark,
                    savedAddress.city,
                    savedAddress.state,
                    savedAddress.pincode,
                  ]
                    .filter(Boolean)
                    .join(', ')}
                </p>

                <span>
                  Is this still your delivery address?
                </span>

                <div className="saved-address-actions">
                  <button
                    type="button"
                    onClick={useSavedAddress}
                  >
                    <Check size={14} />
                    USE SAVED ADDRESS
                  </button>

                  <button
                    type="button"
                    onClick={updateSavedAddress}
                  >
                    UPDATE ADDRESS
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* FORM */}

          <form
            className="checkout-form"
            onSubmit={handleSubmit}
            noValidate
          >

            {/* CONTACT DETAILS */}

            <div className="checkout-field-section">
              <div className="form-section-title">
                <span>01</span>
                <h3>CONTACT INFORMATION</h3>
              </div>

              <div className="form-two-col">
                <label className={errors.fullName ? 'field-error' : ''}>
                  FULL NAME *

                  <input
                    type="text"
                    value={form.fullName}
                    onChange={(event) =>
                      update('fullName', event.target.value)
                    }
                    placeholder="Your full name"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.fullName)}
                  />

                  {errors.fullName && (
                    <small>{errors.fullName}</small>
                  )}
                </label>

                <label className={errors.mobile ? 'field-error' : ''}>
                  MOBILE NUMBER *

                  <input
                    type="tel"
                    value={form.mobile}
                    onChange={(event) =>
                      update(
                        'mobile',
                        event.target.value.replace(/\D/g, '').slice(0, 10)
                      )
                    }
                    placeholder="10-digit mobile number"
                    inputMode="numeric"
                    autoComplete="tel"
                    maxLength={10}
                    aria-invalid={Boolean(errors.mobile)}
                  />

                  {errors.mobile && (
                    <small>{errors.mobile}</small>
                  )}
                </label>
              </div>

              <label className={errors.email ? 'field-error' : ''}>
                EMAIL ADDRESS (OPTIONAL)

                <input
                  type="email"
                  value={form.email}
                  onChange={(event) =>
                    update('email', event.target.value)
                  }
                  placeholder="you@example.com"
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                />

                {errors.email && (
                  <small>{errors.email}</small>
                )}
              </label>
            </div>

            {/* DELIVERY ADDRESS */}

            <div className="checkout-field-section">

              <div className="form-section-title">
                <span>02</span>
                <h3>DELIVERY ADDRESS</h3>
              </div>

              {/* GPS BUTTON */}

              <button
                type="button"
                className="detect-location-button"
                style={{ display: 'inline-flex', visibility: 'visible' }}
                onClick={detectCurrentLocation}
                disabled={locationLoading}
              >
                {locationLoading ? (
                  <Loader2 size={17} className="location-spinner" />
                ) : (
                  <LocateFixed size={17} />
                )}

                {locationLoading
                  ? 'DETECTING LOCATION...'
                  : 'USE MY CURRENT LOCATION'}
              </button>

              {locationMessage && (
                <p
                  className={`location-message ${locationMessageType}`}
                  role="status"
                >
                  {locationMessage}
                </p>
              )}

              {locationAttribution && (
                <p className="location-attribution">
                  Address data ©{' '}
                  <a
                    href="https://www.openstreetmap.org/copyright"
                    target="_blank"
                    rel="noreferrer"
                  >
                    OpenStreetMap contributors
                  </a>
                </p>
              )}

              {/* HOUSE NUMBER */}

              <label>
                HOUSE / FLAT / BUILDING NUMBER
                <span className="optional-label">OPTIONAL</span>

                <input
                  type="text"
                  value={form.houseNumber}
                  onChange={(event) =>
                    update('houseNumber', event.target.value)
                  }
                  placeholder="e.g. H-24, Flat 302, Tower B"
                  autoComplete="address-line1"
                />
              </label>

              {/* STREET */}

              <label className={errors.addressLine ? 'field-error' : ''}>
                STREET / ROAD / LOCALITY *

                <input
                  type="text"
                  value={form.addressLine}
                  onChange={(event) =>
                    update('addressLine', event.target.value)
                  }
                  placeholder="Street, sector, locality"
                  autoComplete="address-line2"
                  aria-invalid={Boolean(errors.addressLine)}
                />

                {errors.addressLine && (
                  <small>{errors.addressLine}</small>
                )}
              </label>

              {/* LANDMARK */}

              <label>
                LANDMARK / AREA NOTE
                <span className="optional-label">OPTIONAL</span>

                <input
                  type="text"
                  value={form.landmark}
                  onChange={(event) =>
                    update('landmark', event.target.value)
                  }
                  placeholder="Nearby landmark"
                />
              </label>

              {/* CITY, STATE, PINCODE */}

              <div className="form-three-col">

                {/* CITY */}

                <label className={errors.city ? 'field-error' : ''}>
                  CITY *

                  <select
                    value={citiesError ? '' : form.city}
                    onChange={(event) =>
                      update('city', event.target.value)
                    }
                    disabled={!form.state || citiesLoading || cities.length === 0}
                    aria-invalid={Boolean(errors.city)}
                  >
                    <option value="">
                      {!form.state
                        ? 'Select state first'
                        : citiesLoading
                          ? 'Loading cities...'
                          : cities.length > 0
                            ? 'Select city'
                            : 'City list unavailable'}
                    </option>

                    {form.city && !cities.includes(form.city) && !citiesError && (
                      <option value={form.city}>{form.city}</option>
                    )}

                    {cities.map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>

                  {citiesLoading && (
                    <small className="field-hint">Loading cities...</small>
                  )}

                  {citiesError && (
                    <>
                      <small className="field-hint">
                        City dropdown could not load. Enter your city manually.
                      </small>
                      <input
                        type="text"
                        value={form.city}
                        onChange={(event) => update('city', event.target.value)}
                        placeholder="Enter city manually"
                        aria-invalid={Boolean(errors.city)}
                      />
                    </>
                  )}

                  {errors.city && (
                    <small>{errors.city}</small>
                  )}
                </label>

                {/* STATE */}

                <label className={errors.state ? 'field-error' : ''}>
                  STATE *

                  <select
                    value={form.state}
                    onChange={(event) =>
                      handleStateChange(event.target.value)
                    }
                    aria-invalid={Boolean(errors.state)}
                  >
                    <option value="">
                      {statesLoading ? 'Loading states...' : 'Select state'}
                    </option>

                    {form.state &&
                      !states.some((state) => state.name === form.state) && (
                        <option value={form.state}>{form.state}</option>
                      )}

                    {states.map((state) => (
                      <option key={state.name} value={state.name}>
                        {state.name}
                      </option>
                    ))}
                  </select>

                  {statesLoading && (
                    <small className="field-hint">Loading Indian states...</small>
                  )}

                  {statesError && (
                    <small className="field-hint">{statesError}</small>
                  )}

                  {errors.state && (
                    <small>{errors.state}</small>
                  )}
                </label>

                {/* PINCODE */}

                <label className={errors.pincode ? 'field-error' : ''}>
                  PIN CODE *

                  <input
                    type="text"
                    value={form.pincode}
                    onChange={(event) =>
                      update(
                        'pincode',
                        event.target.value.replace(/\D/g, '').slice(0, 6)
                      )
                    }
                    placeholder="6 digits"
                    inputMode="numeric"
                    autoComplete="postal-code"
                    maxLength={6}
                    aria-invalid={Boolean(errors.pincode)}
                  />

                  {errors.pincode && (
                    <small>{errors.pincode}</small>
                  )}
                </label>

              </div>

              <div className="country-line">
                <span>COUNTRY</span>
                <strong>INDIA</strong>
              </div>

            </div>

            {/* PAYMENT METHOD */}

            <div className="checkout-payment-method">

              <div className="form-section-title">
                <span>03</span>
                <h3>PAYMENT METHOD</h3>
              </div>

              <label className="cod-option">
                <span className="cod-radio">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked
                    readOnly
                  />
                </span>

                <span className="cod-details">
                  <strong>CASH ON DELIVERY</strong>
                  <small>
                    Pay when your order arrives at your doorstep.
                  </small>
                </span>

                <span className="cod-tag">
                  <CheckCircle2 size={15} />
                  SELECTED
                </span>
              </label>

            </div>

            {/* CHECKOUT NOTE */}

            <div className="checkout-note">
              <ShieldCheck size={19} />

              <p>
                Your contact and delivery information will be used
                for this checkout. Your address is saved in this
                browser for your next visit.
              </p>
            </div>

            {/* ERROR */}

            {submitError && (
              <div className="checkout-submit-error" role="alert">
                {submitError}
              </div>
            )}

            {/* WHATSAPP HANDOFF STATUS */}

            {whatsappNotice && (
              <div className="location-message success" role="status">
                {whatsappNotice}
              </div>
            )}

            {/* SUBMIT */}

            <button
              className="checkout-primary-button checkout-submit"
              type="submit"
            >
              CONTINUE TO WHATSAPP
              <MessageCircle size={18} />
            </button>

            {whatsappUrl && (
              <a
                className="checkout-primary-button checkout-submit"
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                OPEN WHATSAPP
                <ArrowRight size={17} />
              </a>
            )}

            <p className="checkout-mock-note">
              Your order details will open in WhatsApp. Please review
              the message and press Send to share your order with our team.
            </p>

          </form>
        </section>

        {/* RIGHT: ORDER SUMMARY */}

        <aside className="order-summary">

          <div className="summary-heading">
            <h2>YOUR ORDER</h2>

            <span>
              {items.reduce(
                (sum, item) => sum + item.quantity,
                0
              )}{' '}
              ITEMS
            </span>
          </div>

          <div className="summary-products">
            {items.map((item) => {
              const product = products.find(
                (entry) => entry.id === item.productId
              );

              if (!product) return null;

              return (
                <div
                  className="summary-product"
                  key={`${item.productId}-${item.variant}`}
                >
                  <div className="summary-product-image">
                    <ProductImage
                      src={product.image}
                      alt={product.name}
                    />
                  </div>

                  <div className="summary-product-info">
                    <strong>{product.name}</strong>

                    <small>
                      {item.variant} · QTY {item.quantity}
                    </small>
                  </div>

                  <b>
                    {formatPrice(product.price * item.quantity)}
                  </b>
                </div>
              );
            })}
          </div>

          <div className="summary-totals">
            <div>
              <span>SUBTOTAL</span>
              <strong>{formatPrice(subtotal)}</strong>
            </div>

            <div>
              <span>SHIPPING</span>

              <strong>
                {shipping === 0 ? 'FREE' : formatPrice(shipping)}
              </strong>
            </div>

            <div className="summary-total">
              <span>TOTAL</span>
              <strong>{formatPrice(total)}</strong>
            </div>
          </div>

          <div className="summary-payment">
            <Truck size={18} />
            <div>
              <strong>PAYMENT METHOD</strong>
              <span>Cash on Delivery</span>
            </div>
          </div>

          <div className="summary-perks">
            <div>
              <Truck size={17} />
              <span>
                Free shipping on orders above ₹
                {site.freeShippingThreshold.toLocaleString('en-IN')}
              </span>
            </div>

            <div>
              <ShieldCheck size={17} />
              <span>Delivery details validated before submission</span>
            </div>

            <div>
              <Headphones size={17} />
              <span>Need help? Contact our team</span>
            </div>
          </div>

        </aside>
      </div>
    </main>
  );
}