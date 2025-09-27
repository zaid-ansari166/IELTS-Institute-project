import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeatureCards from './components/FeatureCards';
import IELTSFeatures from './components/IELTSFeatures';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <FeatureCards />
      <IELTSFeatures />
      <Testimonials />
      <Footer />
    </div>
  );
}

export default App;

