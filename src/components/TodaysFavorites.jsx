import { Flame } from 'lucide-react';
import './TodaysFavorites.css';

const MENU_ITEMS = [
  {
    id: 1,
    name: 'Mediterranean Quinoa Bowl',
    price: 249,
    calories: 385,
    protein: '22g protein',
    tags: ['High Protein', 'Gluten-Free'],
    testimonial: 'Perfect post-workout meal.',
    author: 'Priya M.',
    orderCount: 12,
    img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=85',
  },
  {
    id: 2,
    name: 'Protein Power Bowl',
    price: 299,
    calories: 420,
    protein: '32g protein',
    tags: ['High Protein', 'Dairy-Free'],
    testimonial: 'This keeps me full for hours',
    author: 'Amit K.',
    orderCount: 8,
    img: 'https://images.unsplash.com/photo-1546069901-d5bfd2cbfb1f?w=800&q=85',
  },
  {
    id: 3,
    name: 'Classic Caesar Salad',
    price: 229,
    calories: 310,
    protein: '18g protein',
    tags: ['Vegetarian', 'Low-Cal'],
    testimonial: 'My go-to for lunch daily!',
    author: 'Neha S.',
    orderCount: 15,
    img: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=800&q=85',
  },
  {
    id: 4,
    name: 'Thai Peanut Noodle Bowl',
    price: 269,
    calories: 380,
    protein: '25g protein',
    tags: ['Vegetarian', 'Gluten-Free'],
    testimonial: 'Love the flavour and freshness',
    author: 'Ravi P.',
    orderCount: 6,
    img: 'https://images.unsplash.com/photo-1595855759920-86582396756a?w=800&q=85',
  },
];

export default function TodaysFavorites() {
  return (
    <section className="favorites section section--large fade-in" id="menu" aria-labelledby="favorites-heading">
      <div className="container">
        <h2 id="favorites-heading" className="favorites__title">
          What Vadodara is ordering right now
        </h2>
        <div className="favorites__grid grid grid-4">
          {MENU_ITEMS.map((item) => (
            <article key={item.id} className="favorites__card card-menu-item card-hover">
              <div className="card-menu-item__img-wrap image-zoom">
                <img src={item.img} alt="" className="card-menu-item__image" />
              </div>
              <div className="card-menu-item__content">
                <h3 className="card-menu-item__title">{item.name}</h3>
                <p className="card-menu-item__meta">
                  ₹{item.price} • {item.calories} cal • {item.protein}
                </p>
                <div className="card-menu-item__tags">
                  {item.tags.map((tag) => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>
                <blockquote className="card-menu-item__testimonial">
                  &ldquo;{item.testimonial}&rdquo; — {item.author}
                </blockquote>
                <div className="card-menu-item__actions">
                  <a href="#order" className="btn btn--primary">Order Now</a>
                  <a href="#menu" className="btn btn--secondary">Full Menu</a>
                </div>
                <p className="card-menu-item__badge">
                  <Flame size={14} aria-hidden />
                  {item.orderCount} people ordered in last hour
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
