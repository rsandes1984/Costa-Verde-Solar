import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Calculator from './components/Calculator';
import AIConsultant from './components/AIConsultant';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-gray-800">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Gallery />
        <Calculator />
        <AIConsultant />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;