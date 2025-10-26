import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <div className="footer" id='footer'>
      <div className="footer-content">
        
        <div className="footer-content-left">
          <h3>FoodExpress</h3>
          <p>Delivering smiles through food.</p>
        </div>

        <div className="footer-content-center">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="#explore-menu">Menu</a></li>
            <li><a href="#footer">Contact</a></li>
          </ul>
        </div>

        <div className="footer-content-right">
          <h4>Connect with Us</h4>
          <p>Email: support@foodexpress.com</p>
          <p>Phone: +91 98765 43210</p>
        </div>

      </div>
    </div>
  );
};

export default Footer;
