const Contact = () => {
  return (
    <section id="contact" className="section container">
      <div className="contact-container">
        <h2 className="contact-title">Let's work <span className="gradient-text">together</span></h2>
        <p className="contact-desc">
          I'm currently available for freelance work and open to new opportunities.
          If you have a project that you want to get started, think you need my help with something, 
          then get in touch.
        </p>
        <a href="mailto:stas-osipov-2004@mail.ru" className="btn btn-primary" style={{ textDecoration: 'none' }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px' }}>
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
            <polyline points="22,6 12,13 2,6"></polyline>
          </svg>
          stas-osipov-2004@mail.ru
        </a>
      </div>
    </section>
  );
};

export default Contact;
