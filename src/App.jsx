import React from 'react';
import Particles from './Particles';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Vision from './components/Vision';
import Contact from './components/Contact';

const App = () => {
  return (
    <div className="relative w-full min-h-screen bg-black pt-10">
      {/* Background Particles (Fixed behind everything) */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <Particles
          particleColors={["#ffffff", "#ffffff"]}
          particleCount={200}
          particleSpread={10}
          speed={0.1}
          particleBaseSize={100}
          moveParticlesOnHover
          particleHoverFactor={6}
          alphaParticles={false}
          disableRotation={false}
          pixelRatio={1}
        />
      </div>

      <Navbar />

      {/* Main Content (Scrollable over background) */}
      <main className="relative z-10 font-sans">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Vision />
        <Contact />
      </main>
    </div>
  );
}

export default App;
