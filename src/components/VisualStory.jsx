import './VisualStory.css';

const STEPS = [
  {
    label: 'Farm',
    sub: 'Sourced from local farms',
    img: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80',
  },
  {
    label: 'Washing',
    sub: 'Cleaned & sanitized',
    img: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=800&q=80',
  },
  {
    label: 'Assembly',
    sub: 'Assembled by certified food handlers',
    img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80',
  },
  {
    label: 'Quality',
    sub: 'Checked for freshness',
    img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80',
  },
  {
    label: 'Packing',
    sub: 'Sealed & temperature-controlled',
    img: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800&q=80',
  },
  {
    label: 'Delivery',
    sub: 'Delivered in 45 minutes',
    img: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=800&q=80',
  },
];

export default function VisualStory() {
  return (
    <section className="visual section fade-in" aria-labelledby="visual-heading">
      <div className="container">
        <h2 id="visual-heading" className="visual__title">
          How Your Bowl is Made — From Farm to Your Door
        </h2>
      </div>
      <div className="visual__scroll">
        <div className="visual__track">
          {STEPS.map((step, i) => (
            <article key={step.label} className="visual__card">
              <div className="visual__img-wrap image-zoom">
                <img src={step.img} alt="" />
              </div>
              <h3 className="visual__label">{step.label}</h3>
              <p className="visual__sub">{step.sub}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
