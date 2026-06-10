import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Certificates from '../components/Certificates';
import Timeline from '../components/Timeline';
import GitHubStats from '../components/GitHubStats';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import ScrollTop from '../components/ScrollTop';

function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certificates />
        <Timeline />
        <GitHubStats />
        <Contact />
      </main>
      <Footer />
      <ScrollTop />
    </>
  );
}

export default Home;
