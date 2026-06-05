export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-logo">Focus<span style={{ color: 'var(--silver)' }}>.</span></div>
      <div className="footer-copy">© {year} Studio Focus. Все права защищены.</div>
    </footer>
  );
}
