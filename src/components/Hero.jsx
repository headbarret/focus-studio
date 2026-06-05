const IMG = process.env.PUBLIC_URL + '/images/hero-bg.jpg';

export default function Hero() {
  const scrollToStudios = () => {
    document.getElementById('studios')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero">
      <div className="hero-bg">
        <img
          src={IMG}
          alt="Интерьер студии"
          onError={e => { e.target.style.display = 'none'; }}
        />
      </div>
      <div className="hero-overlay" />

      <div className="hero-content">
        <div className="hero-eyebrow">
          <span>Москва — Studio Focus</span>
        </div>

        <h1 className="hero-title">
          Пространство для света.<br />
          <em>И тех, кто им управляет.</em>
        </h1>

        <p className="hero-subtitle">
          Студия для брендов, фотографов и креаторов
        </p>

        <div className="hero-actions">
          <button className="btn-primary" onClick={scrollToStudios}>
            <span>Выбрать зал</span>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M2 7H12M7 2l5 5-5 5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <div className="hero-scroll-hint">Скролл</div>
        </div>
      </div>

      <div className="hero-number">01</div>
    </section>
  );
}
