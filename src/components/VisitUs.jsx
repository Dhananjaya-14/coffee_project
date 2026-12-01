function VisitUs() {
  return (
    <section className="visit-us" id="contact">
      <div className="visit-image">
        <img src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1400&q=88" alt="The Maison Café space, ready to welcome you" loading="lazy" />
        <span className="visit-image-note">A LITTLE PLACE TO CALL YOURS</span>
      </div>
      <div className="visit-copy reveal">
        <span className="eyebrow"><i /> THE DOOR IS OPEN</span>
        <h2>Your Next Favorite<br /><em>Coffee Spot.</em></h2>
        <p>We saved you a seat. Come by for your usual, or let us find you a new one.</p>
        <div className="visit-details">
          <div className="visit-detail">
            <span className="detail-label">FIND US</span>
            <address>Maison Café<br />Colombo, Sri Lanka</address>
            <a href="https://maps.google.com/?q=Maison+Café+Colombo+Sri+Lanka" target="_blank" rel="noreferrer" className="underlined-link">Get Directions <span>↗</span></a>
          </div>
          <div className="visit-detail">
            <span className="detail-label">COME ON IN</span>
            <p>Monday – Friday<br />8:00 AM – 8:00 PM</p>
            <p>Saturday – Sunday<br />9:00 AM – 9:00 PM</p>
          </div>
          <div className="visit-detail visit-contact">
            <span className="detail-label">SAY HELLO</span>
            <a href="tel:+94112345678">+94 11 234 5678</a>
            <a href="mailto:hello@maisoncafe.lk">hello@maisoncafe.lk</a>
          </div>
        </div>
        <a className="button-link visit-button" href="https://maps.google.com/?q=Maison+Café+Colombo+Sri+Lanka" target="_blank" rel="noreferrer">Visit Maison <span>↗</span></a>
      </div>
    </section>
  );
}

export default VisitUs;
