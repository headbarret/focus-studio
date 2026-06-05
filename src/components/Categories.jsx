const PUB = process.env.PUBLIC_URL + '/images/';

const CATEGORIES = [
  {
    id: 'brands',
    num: '01',
    title: 'ДЛЯ БРЕНДОВ И МАРКЕТПЛЕЙСОВ',
    text: 'Предметная съёмка, лукбуки, каталоги. Упаковка, которая продаёт — чистые фоны, цветная драматургия или живая атмосфера. Под каждую задачу найдём подходящий зал и свет.',
    tag: 'Бренды · Маркетплейсы · E-commerce',
    bg: PUB + 'cat-brands.jpg',
  },
  {
    id: 'private',
    num: '02',
    title: 'ЧАСТНЫЕ ФОТОСЕССИИ',
    text: 'Портрет, love story, семейные съёмки. Сохраняем моменты без наигранности — в пространстве, где комфортно быть собой. Ассистент поможет выставить свет под нужное настроение.',
    tag: 'Портрет · Love Story · Семья',
    bg: PUB + 'cat-private.jpg',
  },
  {
    id: 'workshops',
    num: '03',
    title: 'ВОРКШОПЫ И МЕРОПРИЯТИЯ',
    text: 'Мастер-классы, творческие встречи, съёмочные дни для групп. Залы легко трансформируются под ваш формат — от учебной студии до атмосферного арт-пространства.',
    tag: 'Воркшопы · Мастер-классы · Мероприятия',
    bg: PUB + 'cat-workshops.jpg',
  },
];

function CategoryStrip({ cat }) {
  return (
    <div className="category-strip">
      <div className="category-strip-bg">
        <img
          src={cat.bg}
          alt={cat.title}
          onError={e => { e.target.style.display = 'none'; }}
        />
      </div>
      <div className="category-strip-overlay" />

      <div className="category-strip-content">
        <div className="category-strip-header">
          <span className="category-strip-num">{cat.num}</span>
          <span className="category-strip-title">{cat.title}</span>
          <span className="category-strip-arrow">
            <svg width="20" height="12" viewBox="0 0 20 12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1 6h18M13 1l6 5-6 5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
        </div>

        <div className="category-strip-body">
          <p className="category-strip-text">{cat.text}</p>
          <span className="category-strip-tag">{cat.tag}</span>
        </div>
      </div>
    </div>
  );
}

export default function Categories() {
  return (
    <section className="categories reveal" id="categories">
      <div className="categories-header">
        <div className="section-label">Для кого</div>
        <h2 className="section-title">Категории съёмок</h2>
      </div>

      <div className="categories-strips">
        {CATEGORIES.map(cat => (
          <CategoryStrip key={cat.id} cat={cat} />
        ))}
      </div>
    </section>
  );
}
