import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Features from './components/Features';
import AiAssistant from './components/AiAssistant';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-dark-bg text-white font-tajawal selection:bg-primary selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Features />
        <AiAssistant />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}

export default App;