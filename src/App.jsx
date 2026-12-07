import { useEffect } from 'react';
import { PROFILE } from './data/profile';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Journey from './components/Journey';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  useEffect(() => {
    document.title = `${PROFILE.name} — ${PROFILE.role}`;
  }, []);

  return (
    <>
      <Navbar name={PROFILE.name} role={PROFILE.role} />
      <Hero
        name={PROFILE.name}
        status={PROFILE.status}
        tagline={PROFILE.tagline}
        links={PROFILE.links}
      />
      <main>
        <About bio={PROFILE.bio} learning={PROFILE.learning} />
        <Skills skills={PROFILE.skills} />
        <Projects projects={PROFILE.projects} />
        <Journey timeline={PROFILE.timeline} />
        <Contact email={PROFILE.email} links={PROFILE.links} />
      </main>
      <Footer name={PROFILE.name} />
    </>
  );
}
