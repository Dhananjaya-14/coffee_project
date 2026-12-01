const details = [
  {
    number: '01',
    title: 'Thoughtfully Sourced',
    text: 'We work with carefully selected coffee beans to bring out exceptional flavor and character.',
  },
  {
    number: '02',
    title: 'Crafted by Hand',
    text: 'Every drink is prepared with care, precision, and a love for the craft.',
  },
  {
    number: '03',
    title: 'Made for Moments',
    text: 'A space to enjoy a quiet morning, meaningful conversations, or a little time for yourself.',
  },
];

function Experience() {
  return (
    <section className="experience section-shell" id="experience">
      <div className="experience-heading reveal">
        <span className="eyebrow"><i /> THE MAISON EXPERIENCE</span>
        <h2>Where Coffee Meets<br /><em>Comfort.</em></h2>
        <p>Come for a cup. Find a place to linger.</p>
      </div>
      <div className="experience-collage">
        <figure className="collage-main reveal">
          <img src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=88" alt="A sunlit café interior with warm, inviting seating" loading="lazy" />
          <figcaption>ROOM TO STAY A LITTLE LONGER</figcaption>
        </figure>
        <div className="collage-side">
          <figure className="collage-top reveal reveal-delay-1">
            <img src="https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=900&q=88" alt="A barista carefully pouring espresso into a cup" loading="lazy" />
            <figcaption>THE CRAFT, UP CLOSE</figcaption>
          </figure>
          <figure className="collage-bottom reveal reveal-delay-2">
            <img src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=900&q=88" alt="A quiet corner of a neighborhood coffee shop" loading="lazy" />
            <figcaption>YOUR EVERYDAY ESCAPE</figcaption>
          </figure>
        </div>
      </div>
      <div className="experience-details">
        {details.map((detail, index) => (
          <article className={`experience-detail reveal reveal-delay-${index + 1}`} key={detail.number}>
            <span className="detail-number">{detail.number} / 03</span>
            <h3>{detail.title}</h3>
            <p>{detail.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Experience;
