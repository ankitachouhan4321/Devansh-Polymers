import React, { useEffect } from "react";
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';


import AOS from "aos";
import "aos/dist/aos.css";

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import BlackABSGranules from './pages/BlackABSGranules';
import MilkyWhiteABSGranules from './pages/MilkyWhiteABSGranules'
import ColouredABSGranules from './pages/ColouredABSGranules';
import BlackPPGranules from './pages/BlackPPGranules';
import WhitePPGranules from './pages/WhitePPGranules';
import NaturalPPGranules from './pages/NaturalPPGranules';
import ColouredPPGranules from './pages/ColouredPPGranules';
import BlackHIPSGranules from './pages/BlackHIPSGranules';
import WhiteHIPSGranules from './pages/WhiteHIPSGranules';

import ScrollToHash from './components/ScrollToHash';



const App = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      offset: 80,
      easing: "ease-in-out",
      once: true,
      mirror: false,
    });
  }, []);
  
  return (
    <>
      <Navbar />
      <ScrollToHash/>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        <Route path="/black-abs-granules" element={<BlackABSGranules/>} />
        <Route path="/milky-white-abs-granules" element={<MilkyWhiteABSGranules/>} />
        <Route path="/coloured-abs-granules" element={<ColouredABSGranules/>}/>
        <Route path="/black-pp-granules" element={<BlackPPGranules />} />
        <Route path="/white-pp-granules" element={<WhitePPGranules />} />
        <Route path="/natural-pp-granules" element={<NaturalPPGranules />} />
        <Route path="/coloured-pp-granules" element={<ColouredPPGranules />} />
        <Route path="/black-hips-granules" element={<BlackHIPSGranules />} />
        <Route path="/white-hips-granules" element={<WhiteHIPSGranules />} />

      
      </Routes>

      <Footer />

    </>
  )
}

export default App
