import { ArrowUpRight, Instagram, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import site from '../data/site.json';
import categories from '../data/categories.json';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-marquee"><div className="footer-marquee-track">{Array.from({ length: 5 }, (_, index) => <span key={index}>BHAGAT NUTRITION <i>✦</i> BUILT ON CONSISTENCY <i>✦</i> AUTHENTICITY MATTERS <i>✦</i> TRAIN WITH INTENT <i>✦</i></span>)}</div></div>
      <div className="footer-main container-wide">
        <div className="footer-brand-column">
          <Link to="/" className="footer-logo"><BrandLogo /></Link>
          <p>{site.footerNote}</p>
          <div className="footer-trust"><ShieldCheck size={17} /><span>AUTHENTICITY IS THE STANDARD.</span></div>
          <a className="footer-social" href={site.instagramUrl} target="_blank" rel="noreferrer"><Instagram size={18} /> FOLLOW THE JOURNEY <ArrowUpRight size={14} /></a>
        </div>
        <div className="footer-link-column"><h4>THE SHOP</h4><Link to="/shop">All products</Link>{categories.slice(0, 7).map((category) => <Link key={category.id} to={`/category/${category.slug}`}>{category.name}</Link>)}</div>
        <div className="footer-link-column"><h4>BHAGAT</h4><Link to="/about">Our story</Link><Link to="/contact">Contact us</Link><Link to="/shop">Shop by goal</Link><Link to="/contact#faqs">FAQs</Link><a href={site.mapsLink} target="_blank" rel="noreferrer">Find our store</a></div>
        <div className="footer-contact-column"><h4>VISIT / CONNECT</h4><a className="footer-contact" href={site.mapsLink} target="_blank" rel="noreferrer"><MapPin size={17} /><span>{site.address}</span></a>{site.phone && <a className="footer-contact" href={`tel:${site.phone}`}><Phone size={17} /><span>{site.phone}</span></a>}<a className="footer-contact" href={`mailto:${site.contactEmail}`}><Mail size={17} /><span>{site.contactEmail}</span></a><p className="support-hours">{site.supportHours}</p>
          <form className="newsletter-form" onSubmit={(event) => { event.preventDefault(); const form = event.currentTarget; const email = new FormData(form).get('email'); console.info('[Bhagat Nutrition] Newsletter signup mock:', email); form.reset(); alert('Thanks for joining the Bhagat Nutrition list.'); }}><label htmlFor="newsletter-email">GET THE GOOD STUFF.</label><div><input id="newsletter-email" type="email" name="email" placeholder="Your email address" required /><button type="submit" aria-label="Subscribe"><ArrowUpRight size={19} /></button></div></form>
        </div>
        <div className="footer-map-section container-wide">
          <div className="footer-map-header">
            <div>
              <span className="footer-map-eyebrow">VISIT OUR STORE</span>
              <h4>FIND US IN GURUGRAM.</h4>
            </div>

            <a
              href={site.mapsLink}
              target="_blank"
              rel="noreferrer"
              className="footer-map-directions"
            >
              GET DIRECTIONS <ArrowUpRight size={15} />
            </a>
          </div>

          <div className="footer-map-frame">
            <iframe
              title="Bhagat Nutrition Store Location"
              src={`https://www.google.com/maps?q=${encodeURIComponent(site.address)}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>

      <div className="footer-bottom container-wide">
        <span>
          © {new Date().getFullYear()} BHAGAT NUTRITION. ALL RIGHTS RESERVED.
        </span>

        <span>MADE FOR THE LONG GAME.</span>

        <div className="footer-bottom-links">
          <Link to="/contact">Support</Link>
          <Link to="/shop">Shop</Link>

          <a
            href="https://sabir-khan-portfolio-gules.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-credit"
            aria-label="Built by Sabir Khan - Visit portfolio"
          >
            BUILT BY <strong>SABIR KHAN</strong>
            <ArrowUpRight size={13} />
          </a>
        </div>
      </div>

    </footer>
  );
}
