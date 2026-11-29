import { useState, useCallback } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import MapExplorer from './components/MapExplorer.jsx';
import Stories from './components/Stories.jsx';
import PlaceCard from './components/PlaceCard.jsx';
import JourneyBuilder from './components/JourneyBuilder.jsx';
import Contact from './components/Contact.jsx';
import Experiences from './components/Experiences.jsx';
import Services from './components/Services.jsx';
import Steps from './components/Steps.jsx';
import About from './components/About.jsx';
import Footer from './components/Footer.jsx';
import { PLACES } from './data/places.js';

export default function App() {
  const [selected, setSelected] = useState([]);
  const toggle = useCallback((id) => setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id])), []);
  return (
    <>
      <Header />
      <main>
        <Hero />
        <MapExplorer selected={selected} onToggle={toggle} />
        <Stories />
        <section className="sec" id="diem-den">
          <h2>Những điểm đến đáng khám phá</h2>
          <div className="grid">{PLACES.map((p) => <PlaceCard key={p.id} place={p} added={selected.includes(p.id)} onToggle={toggle} />)}</div>
        </section>
        <JourneyBuilder selected={selected} setSelected={setSelected} />
        <Experiences />
        <Services />
        <Steps />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
