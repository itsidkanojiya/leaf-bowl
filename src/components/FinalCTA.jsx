import './FinalCTA.css';

const ZOMATO_LINK = 'https://www.zomato.com';
const SWIGGY_LINK = 'https://www.swiggy.com';
const WHATSAPP_NUMBER = '919876543210';
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;

export default function FinalCTA() {
  return (
    <section className="final-cta section fade-in" aria-labelledby="final-cta-heading">
      <div className="container">
        <h2 id="final-cta-heading" className="final-cta__title">
          Your Next Healthy Meal is 45 Minutes Away
        </h2>
        <div className="final-cta__buttons">
          <a href={ZOMATO_LINK} target="_blank" rel="noopener noreferrer" className="btn btn--outline-light final-cta__btn">
            Order on Zomato
          </a>
          <a href={SWIGGY_LINK} target="_blank" rel="noopener noreferrer" className="btn btn--outline-light final-cta__btn">
            Order on Swiggy
          </a>
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn btn--outline-light final-cta__btn">
            Order via WhatsApp
          </a>
        </div>
        <p className="final-cta__code">
          First order? Use code <strong>FRESH50</strong> for ₹50 off
        </p>
      </div>
    </section>
  );
}
