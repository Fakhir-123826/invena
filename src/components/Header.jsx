// Header.jsx
import React, { useState, useEffect, useRef } from "react";

const Header = ({ onMenuClick, isMenuOpen }) => {
  const [isSticky, setIsSticky] = useState(false);
  const ticking = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      if (!ticking.current) {
        window.requestAnimationFrame(() => {
          const scrollPosition = window.scrollY;

          // Add sticky class when scroll down to 120px
          if (scrollPosition >= 120) {
            setIsSticky(true);
          }
          // Remove sticky class when scroll up to 110px or less
          else if (scrollPosition <= 110) {
            setIsSticky(false);
          }

          ticking.current = false;
        });

        ticking.current = true;
      }
    };

    // Add scroll event listener
    window.addEventListener("scroll", handleScroll, { passive: true });

    // Clean up the event listener on component unmount
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []); // Empty dependency array means this effect runs once on mount

  return (
    <header
      className={`header-transparent header-seven header--sticky ${isSticky ? "sticky" : ""}`}
    >
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="header-transparent-main-wrapper">
              <a className="logo" href="/">
                <img
                  src="assets/images/logo/Nex7-logo.png"
                  alt="index"
                  style={{
                    width: "200px",
                    height: "70px",
                    objectFit: "contain",
                  }}
                />
              </a>
              <div className="nav-area">
                <ul>
                  <li className="main-nav mega-menu project-a-after">
                    <a href="#home">Home</a>
                  </li>
                  <li className="main-nav mega-menu">
                    <a href="#about">About</a>
                  </li>
                  <li className="main-nav mega-menu">
                    <a href="#service">Service</a>
                  </li>
                  <li className="main-nav mega-menu">
                    <a href="#project">Project</a>
                  </li>
                  <li className="main-nav project-a-after">
                    <a href="#blog">Blog</a>
                  </li>
                  <li className="main-nav">
                    <a href="#contact">Contact</a>
                  </li>
                </ul>
              </div>
              <div className="action-area">
                <a
                  className="rts-btn btn-primary ml--20 ml_sm--5 header-one-btn quote-btn"
                  href="/contact"
                >
                  Get Quote
                </a>
                <button
                  id="menu-btn"
                  className={`menu-btn menu ml--20 ml_sm--5 ${isMenuOpen ? "active" : ""}`}
                  onClick={onMenuClick}
                >
                  <img
                    className="menu-light"
                    src="/assets/images/icons/01.svg"
                    alt="Menu-icon"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
