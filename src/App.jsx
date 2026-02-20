import { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import WhyChooseUs from './components/WhyChooseUs';
import VisualStory from './components/VisualStory';
import TodaysFavorites from './components/TodaysFavorites';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import BrandStory from './components/BrandStory';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import './App.css';

export default function App() {
  useEffect(() => {
    const els = document.querySelectorAll('.fade-in');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    els.forEach((el) => observer.observe(el));
    return () => els.forEach((el) => observer.unobserve(el));
  }, []);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <WhyChooseUs />
        <VisualStory />
        <TodaysFavorites />
        <HowItWorks />
        <Testimonials />
        <BrandStory />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
