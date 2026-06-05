import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="navbar-logo">
        Focus<span>.</span>
      </div>
      <ul className="navbar-links">
        <li><a href="#studios">Залы</a></li>
        <li><a href="#services">Сервис</a></li>
        <li><a href="#categories">Съемки</a></li>
        <li><a href="#contacts">Контакты</a></li>
      </ul>
      <a
        href="https://t.me/focusstudio"
        target="_blank"
        rel="noopener noreferrer"
        className="btn-primary navbar-cta"
      >
        <span>Забронировать</span>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M2 7H12M7 2l5 5-5 5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </a>
    </nav>
  );
}
