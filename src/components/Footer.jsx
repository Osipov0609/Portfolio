const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{
      textAlign: 'center',
      padding: '2rem',
      borderTop: '1px solid var(--card-border)',
      marginTop: 'auto',
      color: 'var(--text-secondary)'
    }}>
      <div className="container">
        <p style={{ marginBottom: '0.5rem' }}>
          &copy; {currentYear} Creative Developer. All rights reserved.
        </p>
        <p>
          Contact: <a href="mailto:stas-osipov-2004@mail.ru" className="gradient-text" style={{ fontWeight: '500' }}>stas-osipov-2004@mail.ru</a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
