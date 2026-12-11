import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownRight, ArrowRight, BadgeCheck, ChevronLeft, ChevronRight, CirclePlay, Dumbbell, Flame, HeartPulse, ShieldCheck, Star, Truck, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import content from '../data/content.json';
import brands from '../data/brands.json';
import { products } from '../lib/productUtils';
import { ProductCard } from '../components/ProductCard';
import { SectionHeading } from '../components/SectionHeading';
import { BrandLogo } from '../components/BrandLogo';
import CategorySection from '../components/CategorySection';
import InstagramSection from '../components/InstagramSection';
import CertificateShowcase from '../components/CertificateShowcase';

const IconMap = { dumbbell: Dumbbell, flame: Flame, zap: Zap, 'heart-pulse': HeartPulse, activity: Zap, 'battery-charging': Zap } as const;

function HeroCarousel() {
  const [active, setActive] = useState(0);
  const slides = content.heroSlides;
  useEffect(() => {
    const interval = window.setInterval(() => setActive((index) => (index + 1) % slides.length), 6500);
    return () => window.clearInterval(interval);
  }, [slides.length]);
  const slide = slides[active];
  return (
<section className="hero-section" data-theme={document.documentElement.dataset.theme}>
        <AnimatePresence mode="wait">
        <motion.div key={slide.title} className="hero-slide" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
          <div className="hero-backdrop" style={{ backgroundImage: `url(${slide.image})` }} />
          <div className="hero-grain" />
          <div className="hero-content container-wide">
            <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.65 }}>
              <p className="hero-eyebrow"><span />{slide.eyebrow}</p>
              <h1>{slide.title.split('\n').map((line, index) => <span key={line}>{line}{index === 0 && <br />}</span>)}</h1>
              <p className="hero-description">{slide.description}</p>
              <Link to={slide.href} className="button button-primary hero-cta">{slide.cta}<ArrowRight size={17} /></Link>
              <div className="hero-proof"><span className="proof-icon"><ShieldCheck size={16} /></span><span>CURATED BRANDS</span><i /> <span>GENUINE PRODUCTS</span></div>
            </motion.div>
            <motion.div className="hero-product-orbit" initial={{ opacity: 0, scale: 0.9, x: 30 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ delay: 0.25, duration: 0.8 }}>
              <div className="orbit-ring orbit-ring-one" /><div className="orbit-ring orbit-ring-two" />
              <div className="hero-product-glow" />

              <div className="hero-product-pack">
                <motion.img
                  key={slide.productImage}
                  src={slide.productImage}
                  alt="Featured Bhagat Nutrition supplement"
                  className="hero-product-transparent"
                  initial={{ opacity: 0, scale: 0.88, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.55, ease: 'easeOut' }}
                />
              </div>
              <div className="hero-orbit-label"><span>01 / 03</span><b>{slide.accent}</b></div>
            </motion.div>
          </div>
          <div className="hero-bottom container-wide"><span className="hero-scroll"><ArrowDownRight size={16} /> SCROLL TO EXPLORE</span><div className="hero-controls"><button aria-label="Previous slide" onClick={() => setActive((active - 1 + slides.length) % slides.length)}><ChevronLeft size={17} /></button>{slides.map((item, index) => <button key={item.title} className={`hero-dot ${active === index ? 'active' : ''}`} aria-label={`Go to slide ${index + 1}`} onClick={() => setActive(index)} />)}<button aria-label="Next slide" onClick={() => setActive((active + 1) % slides.length)}><ChevronRight size={17} /></button></div><span className="hero-slide-count">0{active + 1} <i>/</i> 0{slides.length}</span></div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}

function GoalSection() {
  return (
    <section className="section-shell goal-section">
      <div className="container-wide">

        <div className="section-head-row">
          <SectionHeading
            eyebrow="START WITH YOUR WHY"
            title="WHAT ARE YOU WORKING TOWARDS?"
            description="Shop smarter. Start with the goal, then find the products that fit your routine."
          />

          <Link to="/shop" className="text-link">
            VIEW ALL GOALS <ArrowRight size={15} />
          </Link>
        </div>

        <div className="goals-grid">
          {content.goals.map((goal, index) => {
            const Icon =
              IconMap[goal.icon as keyof typeof IconMap] ?? Dumbbell;

            return (
              <Link
                to={`/goal/${goal.slug}`}
                className="goal-card"
                key={goal.id}
                style={{
                  backgroundImage: `url("${goal.image}")`,
                  animationDelay: `${index * 50}ms`,
                }}
              >
                <div className="goal-card-top">
                  <span>{goal.eyebrow}</span>
                  <Icon size={21} />
                </div>

                <div className="goal-card-content">
                  <h3>{goal.name}</h3>
                  <p>{goal.description}</p>

                  <span className="goal-arrow">
                    <ArrowRight size={17} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

      </div>
    </section>
  );
}
function BrandSection() {
  return (
    <section className="brand-section section-shell">
      <div className="container-wide brand-heading"><p className="eyebrow"><span />BRANDS THAT MOVE WITH YOU</p><h2>GOOD COMPANY. <em>GREAT WORK.</em></h2><p>Explore well-known names across sports nutrition and everyday wellness.</p></div>
      <div className="brand-marquee"><div className="brand-marquee-track">{[...brands, ...brands].map((brand, index) => <Link to={`/brand/${brand.slug}`} className="brand-wordmark" key={`${brand.id}-${index}`}><strong>{brand.logoText}</strong><span>{brand.name}</span></Link>)}</div></div>
      <div className="container-wide brand-bottom"><span>CURATED RANGE</span><span>10+ BRANDS</span><span><BadgeCheck size={15} /> AUTHENTICITY FIRST</span></div>
    </section>
  );
}

function StorySlider() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const interval = window.setInterval(() => setActive((index) => (index + 1) % content.storySlides.length), 5200);
    return () => window.clearInterval(interval);
  }, []);
  const slide = content.storySlides[active];
  return (
    <section className="story-section section-shell">
      <div className="container-wide story-layout">
        <div className="story-copy"><p className="eyebrow"><span />BHAGAT NUTRITION / {String(active + 1).padStart(2, '0')}</p><AnimatePresence mode="wait"><motion.div key={slide.title} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.45 }}><span className="story-kicker">{slide.eyebrow}</span><h2>{slide.title}</h2><p>{slide.body}</p></motion.div></AnimatePresence><div className="story-controls">{content.storySlides.map((item, index) => <button key={item.title} onClick={() => setActive(index)} className={active === index ? 'active' : ''} aria-label={`Show story slide ${index + 1}`} />)}<Link to="/about" className="text-link">READ OUR STORY <ArrowRight size={15} /></Link></div></div>
        <div className="story-visual"><AnimatePresence mode="wait"><motion.img key={slide.image} src={slide.image} alt="Bhagat Nutrition story" initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .98 }} transition={{ duration: .65 }} /></AnimatePresence><div className="story-visual-stamp"><BrandLogo /><span>BUILT ON TRUST<br />DRIVEN BY PURPOSE</span></div></div>
      </div>
    </section>
  );
}

function VideoSection() {
  return (
    <section className="video-section section-shell">
      <div className="container-wide"><div className="section-head-row"><SectionHeading eyebrow="WATCH / LEARN / MOVE" title="THE KNOW-HOW BEHIND THE GRIND." description="Quick inspiration and explainers to help you make more informed choices." /><span className="video-side-note">THE BHAGAT PLAYLIST <CirclePlay size={18} /></span></div><div className="video-grid">{content.videos.map((video, index) => <a href={`https://www.youtube.com/results?search_query=${encodeURIComponent(video.search)}`} target="_blank" rel="noreferrer" className="video-card" key={video.title}><div className="video-poster"><img src={video.image} alt={video.title} loading="lazy" /><span className="video-play"><CirclePlay size={43} /></span><span className="video-index">0{index + 1}</span></div><div className="video-info"><span>{video.category}</span><h3>{video.title}</h3><ArrowRight size={18} /></div></a>)}</div></div>
    </section>
  );
}

function WhyChooseUs() {
  const icons = [ShieldCheck, Truck, HeartPulse, BadgeCheck, Dumbbell];
  return (
    <section className="why-section section-shell">
      <div className="container-wide"><SectionHeading eyebrow="THE BHAGAT STANDARD" title="WHY CHOOSE US?" description="Good products matter. So does the experience around them." align="center" light /><div className="why-grid">{content.benefits.map((item, index) => { const Icon = icons[index] ?? ShieldCheck; return <div className="why-card" key={item.title}><div className="why-icon"><Icon size={24} /></div><span>0{index + 1} / 05</span><h3>{item.title}</h3><p>{item.description}</p></div>; })}</div></div>
    </section>
  );
}

function Testimonials() {
  const [active, setActive] = useState(0);
  const list = content.testimonials;
  return (
    <section className="testimonials-section section-shell"><div className="container-wide"><div className="section-head-row"><SectionHeading eyebrow="DEMO CONTENT / REPLACE BEFORE LAUNCH" title="CUSTOMER STORIES." description="These are placeholder review cards. Add approved customer feedback before publishing." /><div className="testimonial-controls"><button onClick={() => setActive((active - 1 + list.length) % list.length)} aria-label="Previous testimonial"><ChevronLeft /></button><button onClick={() => setActive((active + 1) % list.length)} aria-label="Next testimonial"><ChevronRight /></button></div></div><div className="testimonial-feature"><div className="testimonial-score"><strong>—<span>/5</span></strong><small>VERIFIED RATING NOT SET</small><div className="score-bar"><i /><i /><i /><i /><i /></div></div><div className="testimonial-quote"><span className="quote-mark">“</span><AnimatePresence mode="wait"><motion.div key={list[active].name} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: .3 }}><p>{list[active].quote}</p><div className="review-author"><span>{list[active].initials}</span><div><strong>{list[active].name}</strong><small>{list[active].role}</small></div><BadgeCheck size={18} /></div></motion.div></AnimatePresence></div></div><div className="testimonial-dots">{list.map((item, index) => <button key={item.name} className={active === index ? 'active' : ''} onClick={() => setActive(index)} aria-label={`Read review ${index + 1}`} />)}</div></div></section>
  );
}

function FAQs() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="faq-section section-shell" id="faqs"><div className="container-wide faq-layout"><div className="faq-intro"><SectionHeading eyebrow="HELP CENTRE" title="QUESTIONS? WE'VE GOT YOU." description="The important details, without the runaround." /><Link to="/contact" className="button button-outline">CONTACT THE TEAM <ArrowRight size={15} /></Link><div className="faq-callout"><ShieldCheck size={21} /><span>Still unsure? Talk to our team before you choose.</span></div></div><div className="faq-list">{content.faqs.map((faq, index) => <div className={`faq-item ${open === index ? 'is-open' : ''}`} key={faq.question}><button onClick={() => setOpen(open === index ? null : index)} aria-expanded={open === index}><span>{String(index + 1).padStart(2, '0')}</span>{faq.question}<i>{open === index ? '−' : '+'}</i></button><AnimatePresence initial={false}>{open === index && <motion.div className="faq-answer" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: .25 }}><p>{faq.answer}</p></motion.div>}</AnimatePresence></div>)}</div></div></section>
  );
}

export function HomePage() {
  const featured = products.filter((product) => product.featured).slice(0, 4);
  const newest = products.filter((product) => product.newArrival).slice(0, 4);
  return (
    <>
      <HeroCarousel />
     
      <CategorySection />

      <div className="trust-strip"><div className="container-wide"><span><ShieldCheck size={16} /> AUTHENTIC BRANDS</span><i /><span><Truck size={16} /> SECURE DELIVERY</span><i /><span><Star size={16} /> CUSTOMER FIRST</span><i /><span><Zap size={16} /> TRAIN WITH INTENT</span></div></div>
      <BrandSection />
      <section className="section-shell bestseller-section"><div className="container-wide"><div className="section-head-row"><SectionHeading eyebrow="THE HEAVY HITTERS" title="BESTSELLERS THAT SHOW UP." description="Popular picks from the Bhagat Nutrition catalogue." /><Link to="/shop" className="text-link">SHOP ALL PRODUCTS <ArrowRight size={15} /></Link></div><div className="product-grid">{featured.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}</div></div></section>
      <GoalSection />
      <section className="section-shell new-arrivals-section"><div className="container-wide"><div className="section-head-row"><SectionHeading eyebrow="FRESH ON THE SHELF" title="NEW ARRIVALS. NO EXCUSES." description="Take a look at the latest additions to the collection." /><Link to="/shop?sort=newest" className="text-link">SEE WHAT'S NEW <ArrowRight size={15} /></Link></div><div className="product-grid">{newest.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}</div></div></section>
      <StorySlider />
      <VideoSection />
      <WhyChooseUs />
      <CertificateShowcase />

      <Testimonials />
      <InstagramSection />

      <FAQs />
    </>
  );
}
