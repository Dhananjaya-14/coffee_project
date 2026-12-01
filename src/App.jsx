import { useEffect } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import SignatureMenu from './components/SignatureMenu.jsx';
import Experience from './components/Experience.jsx';
import Quote from './components/Quote.jsx';
import Gallery from './components/Gallery.jsx';
import VisitUs from './components/VisitUs.jsx';
import Footer from './components/Footer.jsx';

function App() {
  useEffect(() => {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      }),
      { threshold: 0.12 },
    );

    document.querySelectorAll('.reveal').forEach((section) => revealObserver.observe(section));
    return () => revealObserver.disconnect();
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <SignatureMenu />
        <Experience />
        <Quote />
        <Gallery />
        <VisitUs />
      </main>
      <Footer />
    </>
  );
}

export default App;
