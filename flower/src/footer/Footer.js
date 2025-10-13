import React from "react";
import "./Footer.css";


const Footer = () => {
  return (
    <footer className="footer">
      <h2 className="footer-title">Make Someone Happy Today</h2>

      <div className="footer-container">
        <div className="footer-column">
          <a href="#">About Us</a>
          <a href="#">Customize Your Bouquet</a>
          <a href="#">Become a Partner</a>
          <a href="#">Blog</a>
        </div>

        <div className="footer-column">
          <a href="#">Corporate Gifts</a>
          <a href="#">Offers</a>
          <a href="#">Terms & Conditions</a>
          <a href="#">Privacy Policy</a>
        </div>

        <div className="footer-column">
          <a href="#">Franchise</a>
          <a href="#">FAQ</a>
          <a href="#">Contact Us</a>
          <a href="#">WhatsApp</a>
        </div>

        <div className="footer-column">
          <p>Simplify your gifting experience with our app.</p>
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
            alt="Google Play"
            className="play-badge"
          />
        </div>
      </div>

      <div className="subscribe">
        <p>SIGN UP FOR EMAIL OFFERS & UPDATES</p>
        <div className="subscribe-box">
          <input type="email" placeholder="Enter your email" />
          <button>SUBMIT</button>
        </div>
      </div>

      <div className="social-section">
        <p>CONNECT WITH US</p>
        {/* <div className="social-icons">
          <a href="#"><FaFacebookF /></a>
          <a href="#"><FaTwitter /></a>
          <a href="#"><FaYoutube /></a>
          <a href="#"><FaPinterest /></a>
          <a href="#"><FaLinkedinIn /></a>
          <a href="#"><FaInstagram /></a>
        </div> */}
      </div>

      <div className="footer-bottom">
        <p>Copyright © 2009-2025, MyFlowerTree.com, All Rights Reserved.</p>
        <div className="payment-icons">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/0/04/Visa.svg"
            alt="Visa"
          />
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/b/b7/MasterCard_Logo.svg"
            alt="MasterCard"
          />
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/5/5a/Paytm_logo.png"
            alt="Paytm"
          />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
