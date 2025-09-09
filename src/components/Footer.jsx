import React from "react";
import "@fortawesome/fontawesome-free/css/all.min.css";


const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        {/* About Us */}
        <div className="footer-section">
          <h4>ABOUT US</h4>
          <ul>
            {["Home", "About", "Service", "Team"].map((item, index) => (
              <li key={index}>
                <span>›</span>
                <a href={`#${item.toLowerCase()}`}>{item}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Useful Links */}
        <div className="footer-section">
          <h4>USEFUL LINKS</h4>
          <ul>
            {["Team", "Career", "Contact", "FAQ"].map((item, index) => (
              <li key={index}>
                <span>›</span>
                {item === "Career" ? (
                  <a href="/careers">{item}</a>
                ) : (
                  <a href={`#${item.toLowerCase()}`}>{item}</a>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Us */}
        <div className="footer-section">
          <h4>CONTACT US</h4>
          <p>1300 Center Avenue</p>
          <p>Fresno, California</p>
          <p>United States</p>
          <p>
            <strong>Phone:</strong> +123-456-7890
          </p>
          <p>
            <strong>Email:</strong> Info@Example.Com
          </p>

          {/* Social Media */}
          <div className="social-links">
            <a href="#" className="facebook">
              <i className="fab fa-facebook-f"></i>
              <span className="sr-only">Facebook</span>
            </a>
            <a href="#" className="twitter">
              <i className="fab fa-twitter"></i>
              <span className="sr-only">Twitter</span>
            </a>
            <a href="#" className="linkedin">
              <i className="fab fa-linkedin-in"></i>
              <span className="sr-only">LinkedIn</span>
            </a>
            <a href="#" className="instagram">
              <i className="fab fa-instagram"></i>
              <span className="sr-only">Instagram</span>
            </a>
          </div>
        </div>
      </div>

      <div className="credit">
        Copyright © 2025. All Rights Reserved. | &nbsp;<b><a href="#home">SCL Infotech</a></b>
      </div>
    </footer>
  );
};

export default Footer;
