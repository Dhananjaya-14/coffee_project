const drinks = [
  {
    name: 'Velvet Latte',
    category: 'THE HOUSE CLASSIC',
    description: 'Espresso blended with silky steamed milk and a delicate layer of foam.',
    price: '850',
    image: 'https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=900&q=88',
    alt: 'Velvety latte with delicate latte art',
  },
  {
    name: 'Caramel Cloud',
    category: 'A LITTLE INDULGENCE',
    description: 'Smooth espresso, rich caramel, and velvety milk with a soft creamy finish.',
    price: '950',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=88',
    alt: 'Creamy caramel coffee served in a glass',
  },
  {
    name: 'Spanish Cortado',
    category: 'SHORT & SWEET',
    description: 'Bold espresso balanced with perfectly textured milk.',
    price: '750',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=900&q=88',
    alt: 'A small espresso and milk coffee prepared by hand',
  },
  {
    name: 'Mocha Noir',
    category: 'AFTER HOURS',
    description: 'Rich espresso with dark chocolate and steamed milk.',
    price: '1,000',
    image: 'https://images.unsplash.com/photo-1577937927133-66ef06acdf18?auto=format&fit=crop&w=900&q=88',
    alt: 'Dark chocolate mocha topped with fine cocoa',
  },
];

function SignatureMenu() {
  return (
    <section className="signature-menu section-shell" id="menu">
      <div className="menu-heading reveal">
        <div>
          <span className="eyebrow"><i /> FROM OUR ESPRESSO BAR</span>
          <h2>Made to Be<br /><em>Remembered.</em></h2>
        </div>
        <p>Four little reasons to stay<br />for one more moment.</p>
      </div>
      <div className="menu-grid" id="menu-items">
        {drinks.map((drink, index) => (
          <article className={`drink-card reveal reveal-delay-${index % 2 + 1}`} key={drink.name}>
            <div className="drink-image">
              <img src={drink.image} alt={drink.alt} loading="lazy" />
              <span className="drink-number">0{index + 1}</span>
            </div>
            <div className="drink-meta"><span>{drink.category}</span><span> LKR {drink.price}</span></div>
            <h3>{drink.name}</h3>
            <p>{drink.description}</p>
          </article>
        ))}
      </div>
      <div className="menu-bottom reveal">
        <span>MADE FRESH, WITH A LITTLE EXTRA CARE.</span>
        <a className="underlined-link" href="#menu-items">View Full Menu <span>↗</span></a>
      </div>
    </section>
  );
}

export default SignatureMenu;
