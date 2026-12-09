import { motion } from 'framer-motion';
import { ArrowRight, BadgeCheck, Compass, HeartHandshake, ShieldCheck, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import site from '../data/site.json';
import content from '../data/content.json';
import { SectionHeading } from '../components/SectionHeading';
import { BrandLogo } from '../components/BrandLogo';

const iconMap = { shield: ShieldCheck, sparkles: Sparkles, compass: Compass, handshake: HeartHandshake } as const;

export function AboutPage() {
  const about = content.about;
  const [heroFirst, heroSecond] = about.heroTitle.split('\n');
  const [missionFirst, missionSecond] = about.missionTitle.split('\n');

  return (
    <main className="about-page">
      <section className="inner-hero about-hero"><div className="container-wide inner-hero-content"><p className="eyebrow"><i /> {about.heroEyebrow}</p><h1>{heroFirst}<br /><em>{heroSecond}</em></h1><p>{about.heroDescription}</p><Link to="/shop" className="button button-primary">EXPLORE THE SHOP <ArrowRight size={16} /></Link></div><div className="inner-hero-watermark">BHAGAT</div></section>
      <section className="about-intro section-shell"><div className="container-wide about-intro-grid"><div className="about-intro-visual"><img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=90" alt="Strength training gym" /><div className="about-image-stamp"><BrandLogo /></div></div><div className="about-intro-copy"><SectionHeading eyebrow={about.introEyebrow} title={about.introTitle} />{about.introParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}<div className="about-stat-row">{about.stats.map((stat) => <div key={stat.number}><strong>{stat.number}</strong><span>{stat.title}<br />{stat.detail}</span></div>)}</div></div></div></section>
      <section className="mission-section"><div className="container-wide mission-inner"><span className="eyebrow"><i /> {about.missionEyebrow}</span><h2>{missionFirst} <em>{missionSecond}</em></h2><p>{about.missionDescription}</p></div></section>
      <section className="values-section section-shell"><div className="container-wide"><SectionHeading eyebrow={about.valuesEyebrow} title={about.valuesTitle} description={about.valuesDescription} align="center" /><div className="values-grid">{about.values.map((value, index) => { const Icon = iconMap[value.icon as keyof typeof iconMap] ?? ShieldCheck; return <motion.article className="value-card" key={value.number} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ delay: index * .08 }}><span>{value.number} / 04</span><Icon size={28} /><h3>{value.title}</h3><p>{value.body}</p></motion.article>; })}</div></div></section>
      <section className="about-visit section-shell"><div className="container-wide about-visit-grid"><div><SectionHeading eyebrow={about.visitEyebrow} title={about.visitTitle} description={about.visitDescription} /><p className="address-line"><BadgeCheck size={18} />{site.address}</p><a className="button button-primary" href={site.mapsLink} target="_blank" rel="noreferrer">GET DIRECTIONS <ArrowRight size={16} /></a></div><div className="about-visit-visual"><img src="https://images.unsplash.com/photo-1579758629938-03607ccdbaba?auto=format&fit=crop&w=1200&q=85" alt="Training equipment" /><div className="visit-caption"><span>BHAGAT NUTRITION</span><b>GURUGRAM / INDIA</b></div></div></div></section>
    </main>
  );
}
