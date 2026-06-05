import { useEffect } from 'react';
import './styles.css';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Studios from './components/Studios';
import Services from './components/Services';
import Categories from './components/Categories';
import Contacts from './components/Contacts';
import Footer from './components/Footer';

export default function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.08 }
    );

    const elements = document.querySelectorAll('.reveal');
    elements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navbar />
      <Hero />
      <Studios />
      <Services />
      <Categories />
      <Contacts />
      <Footer />
    </>
  );
}
