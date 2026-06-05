import { useState } from 'react';

const PUB = process.env.PUBLIC_URL + '/images/';

const STUDIOS = [
  {
    id: 'loft',
    num: '01',
    name: 'LOFT',
    desc: 'Живая атмосфера индустриального пространства: кирпичные стены, высокие потолки, потоки мягкого естественного света из панорамных окон. Идеален для editorial, портрета и lifestyle.',
    features: ['Кирпичные стены', 'Естественный свет', '70 м²', 'Высокие потолки 4.2 м', 'Гардеробная'],
    equip: ['Profoto D2', 'Набор софтбоксов', 'Стойки', 'V-flat белый/чёрный', 'Рефлекторы'],
    slides: [PUB + 'loft-1.jpg', PUB + 'loft-2.jpg', PUB + 'loft-3.jpg'],
  },
  {
    id: 'cyclorama',
    num: '02',
    name: 'CYCLORAMA',
    desc: 'Идеальная белая бесконечность — без горизонта, без теней в углах. Пространство даёт полную свободу для предметной съёмки, каталогов и динамичных лукбуков.',
    features: ['Бесконечная белая стена', '3D-ракурс', 'Нейтральный фон', '55 м²', 'Чистовой пол'],
    equip: ['Aputure 600d', 'Флаги', 'Флуоресцентный свет', 'Рамки', 'Стойки Kupo'],
    slides: [PUB + 'cyclorama-1.jpg', PUB + 'cyclorama-2.jpg', PUB + 'cyclorama-3.jpg'],
  },
  {
    id: 'neon',
    num: '03',
    name: 'NEON',
    desc: 'Неоновые линии, RGB-панели, цветные гели и туманная машина — зал для тех, кто ищет особую атмосферу. Fashion, музыкальные клипы, концептуальные проекты.',
    features: ['Неоновые конструкции', 'RGB-освещение', 'Дым-машина', 'Тёмный цикл', 'Цветные гели'],
    equip: ['RGB LED-панели', 'Цветные гели', 'Туманная машина', 'Aputure 300d', 'Fresnel-насадки'],
    slides: [PUB + 'neon-1.jpg', PUB + 'neon-2.jpg', PUB + 'neon-3.jpg'],
  },
];

function Slider({ slides, studioName }) {
  const [current, setCurrent] = useState(0);

  const prev = (e) => {
    e.stopPropagation();
    setCurrent(c => (c - 1 + slides.length) % slides.length);
  };
  const next = (e) => {
    e.stopPropagation();
    setCurrent(c => (c + 1) % slides.length);
  };

  return (
    <div className="studio-slider">
      <div
        className="studio-slides"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {slides.map((src, i) => (
          <div className="studio-slide" key={i}>
            <img
              src={src}
              alt={`${studioName} ${i + 1}`}
              onError={e => {
                e.target.style.display = 'none';
                e.target.parentElement.classList.add('img-placeholder');
                e.target.parentElement.setAttribute('data-label', 'Фото скоро');
              }}
            />
          </div>
        ))}
      </div>

      <div className="studio-slider-arrows">
        <button className="studio-slider-arrow" onClick={prev} aria-label="Назад">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M9 2L4 7l5 5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
          </svg>
        </button>
        <button className="studio-slider-arrow" onClick={next} aria-label="Вперёд">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M5 2l5 5-5 5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
          </svg>
        </button>
      </div>

      <div className="studio-slider-nav">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`studio-slider-dot${i === current ? ' active' : ''}`}
            onClick={e => { e.stopPropagation(); setCurrent(i); }}
            aria-label={`Слайд ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

function StudioCard({ studio, isOpen, onToggle }) {
  return (
    <div className={`studio-card${isOpen ? ' open' : ''}`}>
      <button className="studio-trigger" onClick={onToggle} aria-expanded={isOpen}>
        <div className="studio-trigger-left">
          <span className="studio-num">{studio.num}</span>
          <span className="studio-name">{studio.name}</span>
        </div>
        <div className="studio-icon">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
          </svg>
        </div>
      </button>

      <div
        className="studio-body"
        style={{ maxHeight: isOpen ? '700px' : '0' }}
      >
        <div className="studio-body-inner">
          <Slider slides={studio.slides} studioName={studio.name} />

          <div className="studio-info">
            <p className="studio-desc">{studio.desc}</p>

            <div>
              <div className="studio-equip-title">Фишки зала</div>
              <div className="studio-features">
                {studio.features.map(f => (
                  <div key={f} className="studio-feature">{f}</div>
                ))}
              </div>
            </div>

            <div>
              <div className="studio-equip-title">Оборудование</div>
              <div className="studio-equip-list">
                {studio.equip.map(e => (
                  <span key={e} className="studio-equip-tag">{e}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Studios() {
  const [openId, setOpenId] = useState(null);

  const toggle = (id) => setOpenId(prev => prev === id ? null : id);

  return (
    <section className="studios reveal" id="studios">
      <div className="studios-header">
        <div>
          <div className="section-label">Залы</div>
          <h2 className="section-title">Три зала —<br />три настроения</h2>
        </div>
        <p className="studios-intro">
          Каждое пространство — отдельная история. Нажмите на зал, чтобы узнать подробнее.
        </p>
      </div>

      <div className="studios-list">
        {STUDIOS.map(s => (
          <StudioCard
            key={s.id}
            studio={s}
            isOpen={openId === s.id}
            onToggle={() => toggle(s.id)}
          />
        ))}
      </div>
    </section>
  );
}
