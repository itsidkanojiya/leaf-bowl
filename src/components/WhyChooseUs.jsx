import { Leaf, ShieldCheck, RefreshCw, ChevronRight } from 'lucide-react';
import './WhyChooseUs.css';

const FEATURES = [
  {
    icon: Leaf,
    title: 'Made Fresh Daily',
    description: "We don't stock yesterday's leaves. Every bowl prepared within 4 hours.",
    link: '#about',
  },
  {
    icon: ShieldCheck,
    title: 'Zero Preservatives',
    description: 'What you see is what you get. Real veg, real taste, real nutrition.',
    link: '#about',
  },
  {
    icon: RefreshCw,
    title: 'Quality Promise',
    description: 'Not satisfied? Full refund, no questions asked.',
    link: '#about',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="why section fade-in" id="about" aria-labelledby="why-heading">
      <div className="container">
        <h2 id="why-heading" className="sr-only">Why Choose Us</h2>
        <div className="why__grid grid grid-3">
          {FEATURES.map(({ icon: Icon, title, description, link }) => (
            <article key={title} className="why__card card-hover">
              <div className="why__icon-wrap">
                <Icon className="why__icon" size={48} strokeWidth={1.5} aria-hidden />
              </div>
              <h3 className="why__title">{title}</h3>
              <p className="why__desc">{description}</p>
              <a href={link} className="why__link link-animated">
                Learn More <ChevronRight size={18} aria-hidden />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
