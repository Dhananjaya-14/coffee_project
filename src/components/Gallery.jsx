const photographs = [
  {
    image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1000&q=88',
    alt: 'Barista pouring a carefully made coffee',
    caption: 'A moment in the making',
    className: 'gallery-tall',
  },
  {
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=88',
    alt: 'Freshly brewed coffee ready to be enjoyed',
    caption: 'Your daily ritual',
    className: '',
  },
  {
    image: 'https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=900&q=88',
    alt: 'Inviting café interior with wood and warm light',
    caption: 'A seat in the sun',
    className: 'gallery-wide',
  },
  {
    image: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=800&q=88',
    alt: 'Fresh coffee beans ready for grinding',
    caption: 'The good stuff',
    className: '',
  },
  {
    image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1000&q=88',
    alt: 'Friends spending a slow afternoon in a café',
    caption: 'Stay a little longer',
    className: '',
  },
  {
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=88',
    alt: 'Fresh pastry alongside a warm cup of coffee',
    caption: 'Something on the side',
    className: '',
  },
];

function Gallery() {
  return (
    <section className="gallery section-shell" id="gallery">
      <div className="gallery-heading reveal">
        <div>
          <span className="eyebrow"><i /> LITTLE MOMENTS, WELL SPENT</span>
          <h2>A Glimpse Into <em>Maison.</em></h2>
        </div>
        <span className="gallery-note">FROM OUR TABLE TO YOURS</span>
      </div>
      <div className="gallery-grid">
        {photographs.map((photo, index) => (
          <figure className={`gallery-item ${photo.className} reveal reveal-delay-${index % 3 + 1}`} key={photo.alt}>
            <img src={photo.image} alt={photo.alt} loading="lazy" />
            <figcaption>{photo.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export default Gallery;
