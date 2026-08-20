import React from "react";
import "./Footer.css";

const footerLinks = [
  "Privacy",
  "Terms",
  "Support",
  "Contact",
];

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-top">

          <p className="footer-shop-text">
            More ways to shop
            <span> Find a Samsung Store </span>
            or
            <span> other retailer </span>
            near you.
          </p>

        </div>


        <div className="footer-line" />


        <div className="footer-bottom">

          <p className="footer-copy">
            Copyright © 2026 Samsung Electronics.
            All rights reserved.
          </p>


          <div className="footer-links">

            {footerLinks.map((link, index) => (

              <React.Fragment key={link}>

                <button className="footer-link">
                  {link}
                </button>

                {index !== footerLinks.length - 1 && (
                  <span className="footer-separator">
                    |
                  </span>
                )}

              </React.Fragment>

            ))}

          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;