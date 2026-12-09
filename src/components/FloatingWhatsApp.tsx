import { MessageCircle } from 'lucide-react';
import site from '../data/site.json';

export function FloatingWhatsApp() {
  const openWhatsApp = () => {
    const number = site.whatsappNumber.replace(/\D/g, '');
    const message = encodeURIComponent('Hi Bhagat Nutrition, I need help choosing a product.');
    if (!number || number.includes('X')) {
      alert('Add your WhatsApp number in src/data/site.json before launch.');
      return;
    }
    window.open(`https://wa.me/${number}?text=${message}`, '_blank', 'noopener,noreferrer');
  };
  return <button className="whatsapp-float" onClick={openWhatsApp} aria-label="Chat with Bhagat Nutrition on WhatsApp"><MessageCircle size={20} /><span>NEED HELP? CHAT WITH US</span></button>;
}
