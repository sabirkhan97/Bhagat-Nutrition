import {
  ArrowUpRight,
  BadgeCheck,
  Instagram,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Dumbbell,
  Headphones,
} from 'lucide-react';

import { Link } from 'react-router-dom';
import site from '../data/site.json';
import categories from '../data/categories.json';
import { BrandLogo } from './BrandLogo';
import './Footer.css';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer-v2">

      {/* TOP MARQUEE */}
      <div className="footer-v2-marquee">
        <div className="footer-v2-marquee-track">
          {Array.from({ length: 6 }, (_, index) => (
            <span key={index}>
              BHAGAT NUTRITION
              <i>✦</i>
              AUTHENTICITY MATTERS
              <i>✦</i>
              TRAIN WITH INTENT
              <i>✦</i>
              BUILT ON CONSISTENCY
              <i>✦</i>
            </span>
          ))}
        </div>
      </div>

      <div className="footer-v2-container">

        {/* MAIN FOOTER */}
        <div className="footer-v2-main">

          {/* BRAND */}
          <div className="footer-v2-brand">
            <Link
              to="/"
              className="footer-v2-logo footer-v2-logo-button"
              aria-label="Bhagat Nutrition Home"
            >
              <BrandLogo />
            </Link>

            <p className="footer-v2-description">
              {site.footerNote}
            </p>

            <div className="footer-v2-authenticity">
              <ShieldCheck size={17} />
              <span>AUTHENTICITY IS THE STANDARD.</span>
            </div>

            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="footer-v2-social"
            >
              <span className="footer-v2-social-icon">
                <Instagram size={18} />
              </span>
              FOLLOW THE JOURNEY
              <ArrowUpRight size={15} />
            </a>
          </div>

          {/* SHOP */}
          <div className="footer-v2-column">
            <h4>THE SHOP</h4>

            <div className="footer-v2-links">
              <Link to="/shop">All products</Link>

              {categories.slice(0, 7).map((category) => (
                <Link
                  key={category.id}
                  to={`/category/${category.slug}`}
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </div>

          {/* SUPPORT */}
          <div className="footer-v2-column">
            <h4>HELP & SUPPORT</h4>

            <div className="footer-v2-links">
              <Link to="/contact">Contact us</Link>
              <Link to="/contact#faqs">FAQs</Link>
              <Link to="/about">Find our store</Link>

              <a
                href={site.mapsLink}
                target="_blank"
                rel="noreferrer"
              >
                Get directions
              </a>
            </div>
          </div>

          {/* COMPANY */}
          <div className="footer-v2-column">
            <h4>COMPANY</h4>

            <div className="footer-v2-links">
              <Link to="/about">Our story</Link>
              <Link to="/">Home</Link>
              <Link to="/shop">Shop by goal</Link>
              <Link to="/contact">Connect with us</Link>
            </div>
          </div>

          {/* CONTACT */}
          <div className="footer-v2-contact">
            <h4>VISIT / CONNECT</h4>

            <a
              className="footer-v2-contact-item"
              href={site.mapsLink}
              target="_blank"
              rel="noreferrer"
            >
              <MapPin size={17} />
              <span>{site.address}</span>
            </a>

            {site.phone && (
              <a
                className="footer-v2-contact-item"
                href={`tel:${site.phone}`}
              >
                <Phone size={17} />
                <span>{site.phone}</span>
              </a>
            )}

            <a
              className="footer-v2-contact-item"
              href={`mailto:${site.contactEmail}`}
            >
              <Mail size={17} />
              <span>{site.contactEmail}</span>
            </a>

            <p className="footer-v2-hours">
              {site.supportHours}
            </p>
          </div>

        </div>

        {/* TRUST HIGHLIGHTS */}
        <div className="footer-v2-trust">

          <div className="footer-v2-trust-item">
            <ShieldCheck />
            <div>
              <strong>AUTHENTICITY FIRST</strong>
              <span>Genuine product commitment</span>
            </div>
          </div>

          <div className="footer-v2-trust-item">
            <BadgeCheck />
            <div>
              <strong>CURATED NUTRITION</strong>
              <span>Choices built around your goals</span>
            </div>
          </div>

          <div className="footer-v2-trust-item">
            <Dumbbell />
            <div>
              <strong>TRAIN WITH INTENT</strong>
              <span>Consistency over shortcuts</span>
            </div>
          </div>

          <div className="footer-v2-trust-item">
            <Headphones />
            <div>
              <strong>REAL SUPPORT</strong>
              <span>Connect with our team</span>
            </div>
          </div>

        </div>

        {/* STORE MAP */}
        <div className="footer-v2-store">

          <div className="footer-v2-store-info">
            <span className="footer-v2-eyebrow">
              COME SAY HELLO
            </span>

            <h3>
              FIND US IN
              <em> GURUGRAM.</em>
            </h3>

            <p>
              Visit our store and connect with the Bhagat Nutrition team.
            </p>

            <div className="footer-v2-store-address">
              <MapPin size={18} />
              <span>{site.address}</span>
            </div>

            <a
              href={site.mapsLink}
              target="_blank"
              rel="noreferrer"
              className="footer-v2-directions"
            >
              GET DIRECTIONS
              <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="footer-v2-map">
            <iframe
              title="Bhagat Nutrition Gurugram Store"
              src={`https://www.google.com/maps?q=${encodeURIComponent(
                site.address
              )}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

        </div>

        {/* FINAL BOTTOM */}
        <div className="footer-v2-bottom">

          <span>
            © {year} BHAGAT NUTRITION.
            ALL RIGHTS RESERVED.
          </span>

          <span className="footer-v2-bottom-tagline">
            MADE FOR THE LONG GAME.
          </span>

          <div className="footer-v2-bottom-links">
            <Link to="/contact">SUPPORT</Link>
            <Link to="/shop">SHOP</Link>

            <a
              href="https://sabir-khan-portfolio-gules.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Built by Sabir Khan"
            >
              BUILT BY <strong>SABIR KHAN</strong>
              <ArrowUpRight size={13} />
            </a>
          </div>

        </div>

      </div>
    </footer>
  );
}