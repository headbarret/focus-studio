export default function Contacts() {
  return (
    <section className="contacts reveal" id="contacts">
      <div className="contacts-grid">
        {/* Left — info */}
        <div>
          <div className="section-label">Контакты</div>
          <h2 className="contacts-title">
            Приходите.<br />
            <em>Снимайте.</em>
          </h2>
          <p className="contacts-desc">
            Мы поможем подобрать зал, ответим на вопросы по оборудованию
            и подготовим студию к вашему приходу.
          </p>

          <div className="contacts-list">
            <div className="contact-row">
              <span className="contact-label">Адрес</span>
              <span className="contact-value">Москва, ул. Примерная, 12</span>
            </div>
            <div className="contact-row">
              <span className="contact-label">Режим</span>
              <span className="contact-value">Ежедневно 9:00 — 23:00</span>
            </div>
          </div>

          {/* Social links */}
          <div className="contacts-social">
            <a
              href="https://t.me/focusstudio"
              target="_blank"
              rel="noopener noreferrer"
              className="contacts-social-item"
            >
              <svg className="social-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21.8 2.2L1.4 10.1c-1.3.5-1.3 1.3-.2 1.6l5.2 1.6 2 6.3c.3.8.5.9 1.3.4l3-2.7 5.7 4.2c1 .6 1.8.3 2-.9l3.6-17c.4-1.5-.5-2.2-1.2-1.4z" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Telegram — @focusstudio
            </a>

            <a
              href="https://instagram.com/focus.studio"
              target="_blank"
              rel="noopener noreferrer"
              className="contacts-social-item"
            >
              <svg className="social-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="1.4"/>
                <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="1.4"/>
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>
              </svg>
              Instagram — @focus.studio
            </a>

            <a
              href="https://wa.me/79991234567"
              target="_blank"
              rel="noopener noreferrer"
              className="contacts-social-item"
            >
              <svg className="social-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 21l1.65-4.88A9 9 0 1 1 12 21h-.01" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M9.5 9.5c.4 1 1.3 2.4 2.5 3.5 1.2 1.1 2.6 1.8 3.5 2.1.5.1 1-.1 1.3-.5l.7-1c.2-.3.2-.7 0-1l-1.4-1.4a.7.7 0 0 0-.9-.1l-.8.5a5.5 5.5 0 0 1-2.9-2.8l.5-.8a.7.7 0 0 0-.1-.9L10.5 7.5c-.3-.2-.7-.2-1 0l-1 .7c-.4.4-.6.9-.5 1.3z" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              WhatsApp — +7 999 123-45-67
            </a>
          </div>
        </div>

        {/* Right — map placeholder */}
        <div className="contacts-map">
          <div className="map-placeholder">
            <div className="map-pin">
              <svg width="32" height="40" viewBox="0 0 32 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 0C7.163 0 0 7.163 0 16c0 10.627 14.4 23.04 15.02 23.573a1.333 1.333 0 0 0 1.96 0C17.6 39.04 32 26.627 32 16 32 7.163 24.837 0 16 0z" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1.5"/>
                <circle cx="16" cy="16" r="5" fill="currentColor"/>
              </svg>
            </div>
            <div className="map-label">Москва, ул. Примерная, 12</div>
            <a
              href="https://maps.google.com/?q=Москва,ул.Примерная,12"
              target="_blank"
              rel="noopener noreferrer"
              className="map-link"
            >
              Открыть карту
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M2 10L10 2M5 2h5v5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
