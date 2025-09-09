import React, { useEffect, useState, useRef } from "react";
import logo from "../images/SCLlogo2.png";
import { HashLink as Link } from "react-router-hash-link";
import { useLocation, useNavigate } from "react-router-dom";

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isHomeActive, setIsHomeActive] = useState(true);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    if (location.pathname === "/") {
      const observer = new IntersectionObserver(
        ([entry]) => {
          setIsHomeActive(entry.isIntersecting);
        },
        { threshold: 0.5 }
      );

      const homeSection = document.querySelector("#home");
      if (homeSection) observer.observe(homeSection);

      return () => {
        if (homeSection) observer.unobserve(homeSection);
      };
    } else {
      setIsHomeActive(false);
    }
  }, [location.pathname]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleHamburgerClick = () => {
    setIsMobileNavOpen(!isMobileNavOpen);
  };

  const handleScroll = (value) => {
    if (location.pathname === "/") {
      const section = document.querySelector(value);
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      navigate("/" + value);
    }
    setIsDropdownOpen(false);
    setIsMobileNavOpen(false);
  };

  return (
    <>
      <header
        className={`header ${isMobileNavOpen ? "expanded" : ""}`}
      >
        <Link to="/#home" id="logoLink" className="logo" smooth>
          <img src={logo} alt="SCL Infotech Logo" />
        </Link>

        <div
          className={`hamburger ${isMobileNavOpen ? "active" : ""}`}
          onClick={handleHamburgerClick}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        <nav className={`navbar ${isMobileNavOpen ? "nav-open" : ""}`}>
          <ul>
            <li>
              <Link
                smooth
                to="/#home"
                className={location.hash === "#home" ? "active" : ""}
                onClick={() => setIsMobileNavOpen(false)}
              >
                home
              </Link>
            </li>
            <li>
              <Link
                smooth
                to="/#about"
                className={location.hash === "#about" ? "active" : ""}
                onClick={() => setIsMobileNavOpen(false)}
              >
                about
              </Link>
            </li>
            <li ref={dropdownRef} className="dropdown" style={{ position: "relative" }}>
  <style>{`
    .dropdown .dropdown-toggle {
      color: #fff;
      font-weight: 600;
      font-size: 1.1rem;
      text-decoration: none;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 0.5rem 0;
      transition: color 0.3s ease;
    }

    .dropdown .dropdown-toggle:hover,
    .dropdown .dropdown-toggle.active {
      color: black;
    }

    .dropdown .dropdown-menu {
      position: absolute;
      top: 100%;
      left: 0;
      margin-top: 10px;
      background-color: #1e1e2f; /* Solid background */
      border-radius: 8px;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
      z-index: 999;
      min-width: 180px;
      padding: 0.3rem 0;
    }

    .dropdown .dropdown-menu li {
      margin: 0;
      padding: 0;
    }

    .dropdown .dropdown-menu li a {
      display: block;
      padding: 10px 18px;
      color: #fff;
      font-weight: 500;
      text-decoration: none;
      transition: background 0.3s ease, color 0.3s ease;
    }

    .dropdown .dropdown-menu li a:hover {
      background-color: #34344a;
      color: black;
    }

    .dropdown .arrow {
      font-size: 0.8rem;
      transition: transform 0.2s ease;
    }

    .dropdown .dropdown-toggle.active .arrow {
      transform: rotate(180deg);
    }

    @media (max-width: 768px) {
      .dropdown .dropdown-menu {
        position: static;
        box-shadow: none;
        margin-top: 0;
        background: #1e1e2f;
      }
    }
  `}</style>

  <Link
    to="#"
    className={`dropdown-toggle ${isDropdownOpen ? "active" : ""}`}
    onClick={(e) => {
      e.preventDefault(); // prevent page jump
      setIsDropdownOpen(!isDropdownOpen);
    }}
  >
    Why SCL <span className="arrow">▾</span>
  </Link>

  {isDropdownOpen && (
    <ul className="dropdown-menu">
      <li>
        <Link smooth to="/#team" onClick={() => setIsDropdownOpen(false)}>
          Teams
        </Link>
      </li>
      <li>
        <Link smooth to="/#service" onClick={() => setIsDropdownOpen(false)}>
          Services
        </Link>
      </li>
      <li>
        <Link smooth to="/#client-feedback" onClick={() => setIsDropdownOpen(false)}>
          Client Feedbacks
        </Link>
      </li>
    </ul>
  )}
</li>

            <li>
              <Link
                to="/careers"
                className={location.pathname === "/careers" ? "active" : ""}
                onClick={() => setIsMobileNavOpen(false)}
              >
                career
              </Link>
            </li>
            <li>
              <Link
                smooth
                to="/#contact"
                className={location.hash === "#contact" ? "active" : ""}
                onClick={() => setIsMobileNavOpen(false)}
              >
                contact
              </Link>
            </li>
          </ul>
        </nav>
      </header>

      <style>{`
        .header {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          padding: 2px 20px;
          z-index: 999;
          display: flex;
          justify-content: space-between;
          align-items: center;
          transition: background-color 0.4s ease, padding 0.3s ease;
        
          background: -webkit-linear-gradient(135deg, #66ffcca1 0%, #ffccff 100%);

          box-shadow: 0 0 20px rgba(244, 239, 239, 0.3);
          backdrop-filter: blur(10px);
        }

        .logo img {
          height: 50px;
          transition: transform 0.3s ease;
        }

        .logo img:hover {
          transform: scale(1.05);
        }

        .navbar ul {
          display: flex;
          gap: 30px;
          list-style: none;
          margin: 0;
          padding: 0;
        }

        .navbar ul li a,
        .dropdown-toggle {
          color: white;
          text-decoration: none;
          font-size: 1rem;
          font-weight: 500;
          transition: all 0.3s ease;
        }

        .navbar ul li a:hover,
        .dropdown-toggle:hover,
        .navbar ul li a.active {
          color: white;
          font-weight: 600;
        }

        .dropdown {
          position: relative;
        }

        .dropdown-menu {
          position: absolute;
          top: 40px;
          left: 0;
          background: rgba(249, 243, 243, 1);
          backdrop-filter: blur(12px);
          border-radius: 8px;
          overflow: hidden;
          min-width: 150px;
          z-index: 1000;
        }

        .dropdown-menu li {
          padding: 10px 20px;
          cursor: pointer;
          color: white;
          transition: background 0.3s ease;
        }

        .dropdown-menu li:hover {
          background: rgba(255, 255, 255, 1);
        }

        .arrow {
          margin-left: 5px;
          font-size: 0.8rem;
        }

        .hamburger {
          display: none;
          flex-direction: column;
          gap: 5px;
          cursor: pointer;
        }

        .hamburger span {
          display: block;
          width: 25px;
          height: 3px;
          background: white;
          border-radius: 3px;
        }

        @media (max-width: 991px) {
          .hamburger {
            display: flex;
          }

          .navbar {
            position: absolute;
            top: 70px;
            left: 0;
            width: 100%;
            background: linear-gradient(180deg, #fca5a5, #c084fc, #60a5fa);
            flex-direction: column;
            align-items: center;
            display: none;
            padding: 20px 0;
          }

          .navbar.nav-open {
            display: flex;
          }

          .navbar ul {
            flex-direction: column;
            gap: 20px;
          }

          .dropdown-menu {
            position: static;
            width: 100%;
          }
        }
      `}</style>
    </>
  );
};

export default Header;
