const About = () => {
  return (
    <section id="about" className="section container">
      <h2 className="section-title">About <span className="gradient-text">Me</span></h2>
      <p className="section-subtitle">A brief introduction to who I am and what I do.</p>
      
      <div className="about-grid">
        <div className="about-image">
          <div style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>
            [Your Photo / Avatar here]
          </div>
        </div>
        <div className="about-content">
          <p>
            I am a passionate frontend developer with a keen eye for aesthetics and performance. 
            My journey into web development started with a curiosity to understand how things work under the hood.
          </p>
          <p>
            Today, I specialize in crafting beautiful interfaces using React, focusing on 
            delivering seamless user experiences with modern design principles such as glassmorphism, 
            fluid typography, and dynamic micro-interactions.
          </p>
          <p>
            When I am not coding, I am exploring the latest design trends, contributing to open-source, 
            or finding inspiration in art and technology.
          </p>
          <button className="btn btn-outline" style={{ marginTop: '1rem' }}>
            Download Resume
          </button>
        </div>
      </div>
    </section>
  );
};

export default About;
