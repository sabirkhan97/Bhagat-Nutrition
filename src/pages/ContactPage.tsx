import { useState, type FormEvent } from 'react';
import { ArrowRight, Clock3, Mail, MapPin, MessageCircle, Send } from 'lucide-react';
import site from '../data/site.json';
import { SectionHeading } from '../components/SectionHeading';
import content from '../data/content.json';

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = Object.fromEntries(new FormData(form).entries());
    console.info('[Bhagat Nutrition] Mock contact form submission:', formData);
    setSubmitted(true);
    form.reset();
  };

  return (
    <main className="contact-page">
      <section className="inner-hero contact-hero"><div className="container-wide inner-hero-content"><p className="eyebrow"><i /> WE'RE HERE TO HELP</p><h1>LET'S TALK<br /><em>GOOD NUTRITION.</em></h1><p>Questions about a product, an order or where to start? Send the team a note.</p></div><div className="inner-hero-watermark">CONNECT</div></section>
      <section className="contact-main section-shell"><div className="container-wide contact-layout"><div className="contact-details"><SectionHeading eyebrow="GET IN TOUCH" title="WHAT'S ON YOUR MIND?" description="Leave a few details and we'll know how to help." /><div className="contact-detail-card"><span><MapPin size={19} /></span><div><small>VISIT OUR STORE</small><p>{site.address}</p><a href={site.mapsLink} target="_blank" rel="noreferrer">OPEN MAP <ArrowRight size={14} /></a></div></div><div className="contact-detail-card"><span><Mail size={19} /></span><div><small>EMAIL THE TEAM</small><p>{site.contactEmail}</p><a href={`mailto:${site.contactEmail}`}>SEND EMAIL <ArrowRight size={14} /></a></div></div><div className="contact-detail-card"><span><Clock3 size={19} /></span><div><small>SUPPORT HOURS</small><p>{site.supportHours}</p><small>Store hours may change on holidays.</small></div></div><div className="contact-social-note"><MessageCircle size={20} /><p>Need a quick product pointer? Use the WhatsApp chat shortcut.</p></div></div>
        <div className="contact-form-card"><div className="contact-form-top"><span>01 / SEND A MESSAGE</span><Send size={20} /></div>{submitted ? <div className="contact-success"><div><Send size={25} /></div><h3>MESSAGE RECEIVED.</h3><p>This is a front-end demo. The form payload has been logged to the browser console.</p><button className="button button-outline" onClick={() => setSubmitted(false)}>SEND ANOTHER MESSAGE</button></div> : <form onSubmit={handleSubmit} className="contact-form"><label>YOUR NAME<input name="name" placeholder="Full name" required minLength={2} /></label><div className="form-two-col"><label>EMAIL ADDRESS<input type="email" name="email" placeholder="you@example.com" required /></label><label>MOBILE NUMBER<input name="mobile" type="tel" inputMode="numeric" pattern="[6-9][0-9]{9}" maxLength={10} placeholder="10-digit number" required /></label></div><label>WHAT CAN WE HELP WITH?<select name="topic" defaultValue="product"><option value="product">Product information</option><option value="order">Order support</option><option value="store">Store / visit enquiry</option><option value="other">Something else</option></select></label><label>YOUR MESSAGE<textarea name="message" placeholder="Write your message here..." rows={5} required minLength={8} /></label><button type="submit" className="button button-primary button-full">SEND MESSAGE <ArrowRight size={16} /></button><small>Demo form only: submission is logged in your browser console and is not sent to a server.</small></form>}</div></div></section>
      <section className="map-section"><div className="container-wide map-heading"><SectionHeading eyebrow="COME THROUGH" title="RIGHT HERE IN GURUGRAM." description="Find the store and plan your visit." /><a href={site.mapsLink} target="_blank" rel="noreferrer" className="text-link">OPEN GOOGLE MAPS <ArrowRight size={15} /></a></div><div className="container-wide map-frame-wrap"><iframe title="Bhagat Nutrition store location map" src={site.mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /></div></section>
      <section className="contact-faq-mini section-shell" id="faqs"><div className="container-wide"><SectionHeading eyebrow="QUICK ANSWERS" title="BEFORE YOU REACH OUT." /><div className="contact-faq-grid">{content.faqs.slice(0, 3).map((faq) => <article key={faq.question}><h3>{faq.question}</h3><p>{faq.answer}</p></article>)}</div></div></section>
    </main>
  );
}
