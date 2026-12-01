function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-shade" />
      <div className="hero-copy">
        <div className="hero-kicker"><span className="hero-kicker-line" /> SPECIALTY COFFEE <i>·</i> EST. 2024</div>
        <h1>Coffee, Crafted<br />With <em>Intention.</em></h1>
        <p>Discover the art of exceptional coffee, where every cup tells a story of passion, craftsmanship, and quiet moments.</p>
        <div className="hero-actions">
          <a className="button-link" href="#menu">Explore Our Menu <span>↗</span></a>
          <a className="hero-secondary" href="#story">Discover Our Story <span>↗</span></a>
        </div>
      </div>
      <div className="hero-caption"><span>COLOMBO, SRI LANKA</span><span>6°55' N — 79°51' E</span></div>
      <a className="scroll-cue" href="#story" aria-label="Scroll to our story"><span>SCROLL TO DISCOVER</span><i /></a>
    </section>
  );
}

export default Hero;
