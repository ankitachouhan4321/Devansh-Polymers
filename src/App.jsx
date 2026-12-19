import React, { useEffect } from "react";
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';


import AOS from "aos";
import "aos/dist/aos.css";

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import PlainPackagingBox from './pages/PlainPackagingBox';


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

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        <Route path="/plain-packaging-box" element={<PlainPackagingBox/>} />
      
      </Routes>

      <Footer />

    </>
  )
}

export default App
