import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Inventory from './components/Inventory';
import Services from './components/Services';
import Footer from './components/Footer';
import FloatingChat from './components/FloatingChat';

function App() {
  return (
    <div className="bg-lux-black text-neutral-400 font-sans selection:bg-lux-gold selection:text-lux-black overflow-x-hidden min-h-screen">
      <Navbar />
      <Hero />
      <Stats />
      <Inventory />
      <Services />
      <Footer />
      <FloatingChat />
    </div>
  );
}

export default App;
