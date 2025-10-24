import { useState } from 'react';
import './App.css';

const navigationItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
];

function App() {
  const [activePage, setActivePage] = useState('home');

  const renderPage = () => {
    if (activePage === 'about') {
      return <AboutPage onBackToHome={() => setActivePage('home')} />;
    }

    return <HomePage onExplore={() => setActivePage('about')} />;
  };

  return (
    <div className="app-shell">
      <div className="background-gradient" />
      <header className="navbar">
        <div className="brand">
          <span className="brand-mark">◆</span>
          Aurora Studio
        </div>
        <nav className="nav-links">
          {navigationItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActivePage(item.id)}
              className={`nav-link ${activePage === item.id ? 'active' : ''}`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </header>

      <main className="page-content">{renderPage()}</main>

      <footer className="footer">© {new Date().getFullYear()} Aurora Studio. Crafted with care.</footer>
    </div>
  );
}

function HomePage({ onExplore }) {
  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <p className="eyebrow">Creative &amp; modern</p>
          <h1>Designing digital experiences that feel effortlessly premium.</h1>
          <p className="description">
            Aurora Studio blends strategy, design, and technology to craft experiences that
            delight customers and accelerate growth.
          </p>
          <div className="hero-actions">
            <button type="button" className="primary-action" onClick={onExplore}>
              Learn more about us
            </button>
            <a className="secondary-action" href="#contact">View our services</a>
          </div>
        </div>
        <div className="hero-card">
          <div className="hero-stat">
            <span className="stat-number">120+</span>
            <span className="stat-label">projects delivered</span>
          </div>
          <div className="hero-stat">
            <span className="stat-number">18</span>
            <span className="stat-label">industry awards</span>
          </div>
          <div className="hero-card-footer">Trusted by startups and global brands alike.</div>
        </div>
      </section>

      <section className="feature-grid" id="contact">
        <article className="feature-card">
          <h2>Strategy &amp; Vision</h2>
          <p>
            We partner with you to uncover the heart of your brand and shape a future-proof
            roadmap that inspires teams and customers alike.
          </p>
        </article>
        <article className="feature-card">
          <h2>Design Systems</h2>
          <p>
            From typography to micro-interactions, every element is crafted to feel cohesive,
            polished, and unmistakably yours.
          </p>
        </article>
        <article className="feature-card">
          <h2>Immersive Builds</h2>
          <p>
            Our engineers bring designs to life with performant, accessible experiences optimized
            for every device and screen size.
          </p>
        </article>
      </section>

      <section className="testimonial">
        <blockquote>
          “Aurora Studio delivered a product that exceeded our expectations in both aesthetics and
          performance. The team felt like an extension of our own.”
        </blockquote>
        <cite>— Jamie Brooks, VP of Product at Northwind Labs</cite>
      </section>
    </>
  );
}

function AboutPage({ onBackToHome }) {
  return (
    <>
      <section className="about-hero">
        <h1>We’re a small team with bold ideas.</h1>
        <p>
          Founded in 2014, Aurora Studio is a collective of designers, developers, and storytellers
          who believe that meaningful experiences are built at the intersection of empathy and
          innovation.
        </p>
        <button type="button" className="ghost-button" onClick={onBackToHome}>
          Back to home
        </button>
      </section>

      <section className="about-grid">
        <article className="about-card">
          <h2>Our Approach</h2>
          <p>
            Every engagement begins with listening. We immerse ourselves in your world to truly
            understand your customers and translate insights into thoughtful design.
          </p>
        </article>
        <article className="about-card">
          <h2>Team Culture</h2>
          <p>
            Collaboration sits at the heart of our studio. Weekly creative labs and design sprints
            ensure every voice contributes to the final experience.
          </p>
        </article>
        <article className="about-card">
          <h2>Impact</h2>
          <p>
            From fintech to non-profits, we champion missions that make a difference. Our work has
            helped clients raise $40M+ in funding and grow communities worldwide.
          </p>
        </article>
      </section>
    </>
  );
}

export default App;
