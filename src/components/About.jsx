function About() {
  return (
    <section className="about section-shell" id="story">
      <div className="about-image reveal">
        <img
          src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=88"
          alt="A freshly prepared cup of coffee in the warm morning light"
          loading="lazy"
        />
        <span className="image-index">MAISON, IN THE MAKING — 01</span>
      </div>
      <div className="about-copy reveal">
        <span className="eyebrow"><i /> OUR PHILOSOPHY</span>
        <h2>A Ritual Worth<br />Slowing <em>Down For.</em></h2>
        <p>At Maison, coffee is more than a daily habit. It is a moment to pause, reconnect, and appreciate the little things. From thoughtfully sourced beans to carefully crafted drinks, every detail is designed to make your experience meaningful.</p>
        <a className="underlined-link" href="#experience">Learn More <span>↗</span></a>
        <div className="about-signature">A little more <em>intentional.</em></div>
      </div>
    </section>
  );
}

export default About;
