import { ChevronRight } from 'lucide-react';
import './BrandStory.css';

const FOUNDER_IMG = 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=800&q=85';

export default function BrandStory() {
  return (
    <section className="story section fade-in" id="about" aria-labelledby="story-heading">
      <div className="container">
        <div className="story__grid">
          <div className="story__img-wrap image-zoom">
            <img src={FOUNDER_IMG} alt="Leaf & Bowl founder in kitchen with fresh bowl" />
          </div>
          <div className="story__content">
            <h2 id="story-heading" className="story__title">
              Why We Started Leaf & Bowl
            </h2>
            <p className="story__text">
              In 2024, we realized Vadodara had amazing restaurants but nowhere truly focused on health-first food. We wanted to change that — fresh ingredients, made to order, delivered before your lunch break. No preservatives, no shortcuts. Just real food, real fast.
            </p>
            <a href="#about" className="story__link link-animated">
              Read Full Story <ChevronRight size={20} aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
