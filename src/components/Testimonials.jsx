import { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import './Testimonials.css';

const TESTIMONIALS = [
  {
    id: 1,
    text: "I've been ordering for 3 months straight. The consistency is what keeps me coming back. Every bowl tastes like it was made in front of me.",
    author: 'Rahul Sharma',
    location: 'Alkapuri',
    orders: 47,
  },
  {
    id: 2,
    text: "Best healthy food option in Vadodara. Fresh, tasty, and delivered on time. I order at least twice a week now.",
    author: 'Priya M.',
    location: 'Manjalpur',
    orders: 28,
  },
  {
    id: 3,
    text: "Finally, a place that gets it right — no soggy leaves, no weird dressings. Just clean, fresh salads. 10/10.",
    author: 'Amit K.',
    location: 'Sayajigunj',
    orders: 15,
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const t = TESTIMONIALS[active];

  const prev = () => setActive((a) => (a === 0 ? TESTIMONIALS.length - 1 : a - 1));
  const next = () => setActive((a) => (a === TESTIMONIALS.length - 1 ? 0 : a + 1));

  return (
    <section className="testimonials section fade-in" aria-labelledby="testimonials-heading">
      <div className="container">
        <h2 id="testimonials-heading" className="sr-only">Customer Testimonials</h2>
        <div className="testimonials__card card-testimonial">
          <div className="card-testimonial__rating" aria-hidden>
            <Star size={28} fill="currentColor" />
            <Star size={28} fill="currentColor" />
            <Star size={28} fill="currentColor" />
            <Star size={28} fill="currentColor" />
            <Star size={28} fill="currentColor" />
          </div>
          <blockquote className="card-testimonial__text">&ldquo;{t.text}&rdquo;</blockquote>
          <cite className="card-testimonial__author">{t.author}, {t.location}</cite>
          <p className="card-testimonial__meta">Ordered {t.orders} times</p>
        </div>
        <div className="testimonials__nav">
          <button type="button" onClick={prev} aria-label="Previous testimonial" className="testimonials__btn">
            <ChevronLeft size={24} aria-hidden />
            Previous
          </button>
          <div className="testimonials__dots" role="tablist" aria-label="Testimonial slides">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={`Go to testimonial ${i + 1}`}
                className={`testimonials__dot ${i === active ? 'testimonials__dot--active' : ''}`}
                onClick={() => setActive(i)}
              />
            ))}
          </div>
          <button type="button" onClick={next} aria-label="Next testimonial" className="testimonials__btn">
            Next
            <ChevronRight size={24} aria-hidden />
          </button>
        </div>
        <div className="testimonials__badges">
          <span className="testimonials__badge">FSSAI</span>
          <span className="testimonials__badge">ISO 22000</span>
          <span className="testimonials__badge">4.8★ Zomato</span>
          <span className="testimonials__badge">100% Veg</span>
        </div>
      </div>
    </section>
  );
}
