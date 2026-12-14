import React from 'react';
import { Link } from 'react-router-dom';
import '../Styling/Footer.css';

const Footer = () => {
  return (
    <footer className="soko-footer">
      <div className="container">
        <div className="row footer-row">
          {/* Column 1: brand */}
          <div className="col-12 col-md-4 mb-4">
            <h5 className="footer-brand">
              <span className="footer-leaf">🌿</span> SokoGarden
            </h5>
            <p className="footer-text">
              Fresh produce and garden goods from local sellers, delivered to
              you. Shop easily and pay with M-Pesa.
            </p>
            <div className="footer-social">
              <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">f</a>
              <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X">𝕏</a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">in</a>
              <a href="https://wa.me/" target="_blank" rel="noreferrer" aria-label="WhatsApp">wa</a>
            </div>
          </div>

          {/* Column 2: quick links */}
          <div className="col-6 col-md-4 mb-4">
            <h5 className="footer-heading">Quick links</h5>
            <ul className="footer-links">
              <li><Link to="/">Products</Link></li>
              <li><Link to="/addproducts">Add product</Link></li>
              <li><Link to="/signin">Sign in</Link></li>
              <li><Link to="/signup">Sign up</Link></li>
              <li><Link to="/mpesapayments">Pay with M-Pesa</Link></li>
            </ul>
          </div>

          {/* Column 3: contact */}
          <div className="col-6 col-md-4 mb-4">
            <h5 className="footer-heading">Contact us</h5>
            <ul className="footer-contact">
              <li>📍 Your address here</li>
              <li>📞 +254 700 000 000</li>
              <li>✉️ hello@sokogarden.com</li>
              <li>🕒 Mon – Sat, 8am – 6pm</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          © {new Date().getFullYear()} SokoGarden. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;