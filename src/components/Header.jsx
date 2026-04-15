import { useState, useEffect } from 'react';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        <div className="logo gradient-text">Portfolio.</div>
        
        {/* Desktop Navigation */}
        <nav className="nav-links desktop-nav">
          <span className="nav-link" onClick={() => scrollTo('home')}>Home</span>
          <span className="nav-link" onClick={() => scrollTo('about')}>About</span>
          <span className="nav-link" onClick={() => scrollTo('projects')}>Projects</span>
          <span className="nav-link" onClick={() => scrollTo('contact')}>Contact</span>
        </nav>

        {/* Mobile Menu Toggle button */}
        <div 
          className={`mobile-menu-btn ${mobileMenuOpen ? 'open' : ''}`} 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>

      {/* Mobile Navigation Overlay */}
      <div className={`mobile-nav-overlay ${mobileMenuOpen ? 'open' : ''}`}>
        <nav className="mobile-nav-links">
          <span className="nav-link" onClick={() => scrollTo('home')}>Home</span>
          <span className="nav-link" onClick={() => scrollTo('about')}>About</span>
          <span className="nav-link" onClick={() => scrollTo('projects')}>Projects</span>
          <span className="nav-link" onClick={() => scrollTo('contact')}>Contact</span>
        </nav>
      </div>
    </header>
  );
};

export default Header;
