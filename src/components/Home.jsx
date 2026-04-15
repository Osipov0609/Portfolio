const Home = () => {
  return (
    <section id="home" className="section container">
      <div className="hero-content">
        <span className="hero-greeting">Welcome to my universe</span>
        <h1 className="hero-title">
          Hi, I'm a <span className="gradient-text">Creative Developer</span>
        </h1>
        <p className="hero-description">
          I build immersive, beautiful, and dynamic digital experiences. 
          Focusing on premium web applications with modern technologies.
        </p>
        <div className="hero-cta">
          <button className="btn btn-primary" onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}>
            View Projects
          </button>
          <button className="btn btn-outline" onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>
            Contact Me
          </button>
        </div>
      </div>
    </section>
  );
};

export default Home;
