import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export function NotFoundPage() {
  return <main className="not-found container-wide"><p className="eyebrow"><i /> 404 / WRONG TURN</p><h1>THIS PAGE<br /><em>SKIPPED LEG DAY.</em></h1><p>The page you're looking for isn't here. Let's get you back to the good stuff.</p><Link to="/" className="button button-primary">BACK HOME <ArrowRight size={16} /></Link></main>;
}
