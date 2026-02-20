import { Smartphone, ChefHat, Truck } from 'lucide-react';
import './HowItWorks.css';

const WHATSAPP_NUMBER = '919876543210';
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;

const STEPS = [
  {
    icon: Smartphone,
    num: 1,
    title: 'Order',
    desc: 'Choose on Zomato, Swiggy, or WhatsApp → Customize → Confirm',
  },
  {
    icon: ChefHat,
    num: 2,
    title: 'We Prepare',
    desc: 'Your order triggers our kitchen. We never pre-make bowls.',
  },
  {
    icon: Truck,
    num: 3,
    title: 'Delivered Fresh',
    desc: 'Sealed, temperature-controlled delivery in 30–45 minutes.',
  },
];

export default function HowItWorks() {
  return (
    <section className="how section fade-in" aria-labelledby="how-heading">
      <div className="container">
        <h2 id="how-heading" className="sr-only">How It Works</h2>
        <div className="how__timeline">
          {STEPS.map((step, i) => (
            <article key={step.num} className="how__step">
              <div className="how__step-icon">
                <step.icon size={40} strokeWidth={1.5} aria-hidden />
              </div>
              <div className="how__step-content">
                <span className="how__step-num">{step.num}</span>
                <h3 className="how__step-title">{step.title}</h3>
                <p className="how__step-desc">{step.desc}</p>
              </div>
              {i < STEPS.length - 1 && <div className="how__connector" aria-hidden />}
            </article>
          ))}
        </div>
        <p className="how__cta">
          Can&apos;t decide? <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">WhatsApp us</a> — we&apos;ll recommend based on your taste & goals.
        </p>
      </div>
    </section>
  );
}
