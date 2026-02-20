import { ChevronRight } from 'lucide-react';
import './Hero.css';

const HERO_IMAGE = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=2400&q=85';

export default function Hero() {
  return (
    <section className="hero" aria-label="Welcome">
      <div className="hero__bg" aria-hidden>
        <img src={HERO_IMAGE} alt="" />
      </div>
      <div className="hero__overlay" aria-hidden />
      <div className="hero__content container">
        <h1 className="hero__title">
          Fresh Salads. Made Today. Delivered to You.
        </h1>
        <p className="hero__subtitle">
          Farm to bowl in 24 hours. No preservatives. No shortcuts.
        </p>
        <div className="hero__ctas">
          <a href="#menu" className="btn btn--primary hero__btn">
            Order Now
          </a>
          <a href="#menu" className="btn btn--outline-light hero__btn">
            See Today&apos;s Menu
            <ChevronRight size={20} aria-hidden />
          </a>
        </div>
        <p className="hero__rating">
          <span className="hero__stars" aria-hidden>⭐</span>
          4.8/5 from 1,200+ orders
        </p>
      </div>
    </section>
  );
}
