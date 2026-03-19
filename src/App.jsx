// App.jsx
import React, { useState } from "react";
import Header from "./components/Header";
import "./Bootstrap.css";
import "./Style.css";
import { Sidebar } from "./components/Sidebar";
import AnywhereHome from "./components/AnywhereHome";
import BannerSeven from "./components/section/Banner";
import SmoothScroll from "./components/SmoothScroll";
import { AboutSec } from "./components/section/AboutSec";
import { Cta } from "./components/section/Cta";
import Services from "./components/section/Services";
import HowWeWork from "./components/section/HowWeWork";
import Projects from "./components/section/ProjectsData";
import TrustedClients from "./components/section/TrustedClients";
import Pricing from "./components/section/Pricing";
import Testimonials from "./components/section/Testimonials";
import Appointment from "./components/section/Appointment";
import Blog from "./components/section/Blog";
import CtaBottom from "./components/section/CtaBottom";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    // Prevent body scroll when menu is open
    if (!isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    document.body.style.overflow = 'unset';
  };

  return (
    <SmoothScroll>
      <div className="page-wrapper radious-none-button">
        <Header onMenuClick={toggleMenu} isMenuOpen={isMenuOpen} />
        <Sidebar isOpen={isMenuOpen} onClose={closeMenu} />
        <AnywhereHome onClick={closeMenu} isMenuOpen={isMenuOpen} />
        <BannerSeven />
        <AboutSec/>
        <Cta/>
        <Services/>
        <HowWeWork/>
        <Projects/>
        <TrustedClients/>
        <Pricing/>
        <Testimonials/>
        <Appointment/>
        <Blog/>
        <CtaBottom/>
        <Footer/>
        {/* <BackToTop/> */}
      </div>
    </SmoothScroll>
  );
}

export default App;