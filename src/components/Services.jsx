import { useState } from 'react';

const TABS = [
  {
    id: 'makeup',
    label: 'Гримерные',
    title: 'Три гримёрных комнаты',
    body: 'Профессиональные гримёрные с дневным светом — идеальные условия для точной работы со светом и цветом. Каждое место оснащено всем необходимым для комфортной подготовки.',
    items: [
      { name: 'Дневной свет', desc: 'Боковое и фронтальное освещение с нейтральным балансом белого' },
      { name: 'Утюжки и фены', desc: 'Профессиональные Remington, Philips, Dyson по запросу' },
      { name: 'Вешалки и стойки', desc: 'Гардеробные системы для нарядов и реквизита' },
      { name: 'Зеркала', desc: 'Трёхстворчатые зеркала с регулируемой подсветкой' },
      { name: 'Диваны', desc: 'Зоны ожидания и релаксации между съёмками' },
      { name: 'Wi-Fi', desc: 'Высокоскоростной интернет во всех гримёрных' },
    ],
  },
  {
    id: 'impulse',
    label: 'Импульсный свет',
    title: 'Импульсное освещение',
    body: 'Парк Profoto — эталон для коммерческой и модной съёмки. Мощный, точный, воспроизводимый результат при каждом кадре.',
    items: [
      { name: 'Profoto D2', desc: '500 Вс, HSS, TTL, синхро до 1/8000' },
      { name: 'Бьюти-диш', desc: 'Серебряный и белый, 55 и 70 см' },
      { name: 'Стрипбоксы', desc: '30×120 и 30×180 см, с сотами' },
      { name: 'Радиосинхронизаторы', desc: 'Profoto Air Remote TTL' },
      { name: 'Октабоксы', desc: '150 см, мягкий рассеянный свет' },
      { name: 'Фоновые стойки', desc: 'Хромированные, до 3 м' },
    ],
  },
  {
    id: 'constant',
    label: 'Постоянный свет',
    title: 'Постоянное освещение',
    body: 'Система Aputure — профессиональный постоянный свет для фото и видео. Тихие вентиляторы, высокий CRI и полный набор шейперов.',
    items: [
      { name: 'Aputure 600d Pro', desc: 'Daylight 5600K, 600 Вт, LS dome' },
      { name: 'Aputure 300d II', desc: 'Мощный вариант для небольших пространств' },
      { name: 'LED-панели', desc: 'Bi-color 3200–5600K, диммирование 0–100%' },
      { name: 'Туманная машина', desc: 'Hazer Antari, тонкий водяной туман' },
      { name: 'Светоформирующие', desc: 'Фреснель, конус, barn doors' },
      { name: 'Цветные гели', desc: 'Полный комплект Rosco и LEE' },
    ],
  },
  {
    id: 'rules',
    label: 'Правила',
    title: 'Правила студии',
    body: 'Мы за бережное и творческое использование пространства. Правила существуют, чтобы следующая команда получила зал таким же идеальным.',
    items: [
      { name: 'Время работы', desc: 'Ежедневно с 9:00 до 23:00, без выходных' },
      { name: 'Музыка — можно', desc: 'Свой плейлист, Bluetooth или aux, разумная громкость' },
      { name: 'Бережно к оборудованию', desc: 'Сообщайте о любых неисправностях — мы всё решим' },
      { name: 'Помогаем с настройкой', desc: 'Ассистент студии поможет собрать свет под задачу' },
      { name: 'Уборка', desc: 'Пожалуйста, оставьте зал в исходном состоянии' },
      { name: 'Бронь', desc: 'Минимум 2 часа, отмена за 24 часа без потерь' },
    ],
  },
];

export default function Services() {
  const [active, setActive] = useState('makeup');
  const tab = TABS.find(t => t.id === active);

  return (
    <section className="services reveal" id="services">
      <div className="services-header">
        <div className="section-label">Сервис</div>
        <h2 className="section-title">Оборудование<br />и условия</h2>
      </div>

      <div className="services-tabs">
        {TABS.map(t => (
          <button
            key={t.id}
            className={`services-tab${active === t.id ? ' active' : ''}`}
            onClick={() => setActive(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {TABS.map(t => (
        <div key={t.id} className={`services-panel${active === t.id ? ' active' : ''}`}>
          <div className="services-content">
            <div>
              <h3 className="services-content-title">{t.title}</h3>
              <p className="services-content-body">{t.body}</p>
            </div>
            <div className="services-items">
              {t.items.map(item => (
                <div key={item.name} className="service-item">
                  <div className="service-item-name">{item.name}</div>
                  <div className="service-item-desc">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
