import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer_wrapper">
          <div className="footer_item">
            <h3 className="footer_title">QUICK LINKS</h3>
            <ul className="footer_link">
              <li>
                <Link to="/contact">Help</Link>
              </li>
              <li>
                <Link to="/about">About</Link>
              </li>
              <li>
                <Link to="/travel">Travel</Link>
              </li>
              <li>
                <Link to="/blog">Blog</Link>
              </li>
              <li>
                <Link to="/contact">Contact Us</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer_wrapper">
          <div className="footer_item">
            <h3 className="footer_title">LEGAL STUFF</h3>
            <ul className="footer_link">
              <li>
                <Link to="/about">Terms Of Use</Link>
              </li>
              <li>
                <Link to="/about">Cookies</Link>
              </li>
              <li>
                <Link to="/about">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/about">Security Policy</Link>
              </li>
              <li>
                <Link to="/travel">Money Back Guarantee</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer_wrapper">
          <div className="footer_item">
            <h3 className="footer_title">OUR TEAM</h3>
            <ul className="footer_link">
              <li>
                <Link to="/about">Testimonials</Link>
              </li>
              <li>
                <Link to="/about">Affiliates</Link>
              </li>
              <li>
                <Link to="/about">Partners</Link>
              </li>
              <li>
                <Link to="/blog">Travel Guides</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer_wrapper">
          <div className="footer_item">
            <h3 className="footer_title">FEATURED SERVICES</h3>
            <ul className="footer_link">
              <li>
                <Link to="/travel">Starter Package</Link>
              </li>
              <li>
                <Link to="/travel">Standard Package</Link>
              </li>
              <li>
                <Link to="/travel">Premium Package</Link>
              </li>
              <li>
                <Link to="/travel">City Tour with Guide</Link>
              </li>
              <li>
                <Link to="/contact">24/7 Trip Support</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="copyright">
        <div className="copyright_wrapper container">
          <p className="peragraph">Copyright 2023-2026 example.com</p>

          <div className="footer_actions">
            <Link to="/contact" className="footer_actions_item">
              <i className="fa-solid fa-message"></i>
            </Link>
            <Link to="/travel" className="footer_actions_item">
              <i className="fa-solid fa-paper-plane"></i>
            </Link>
            <Link to="/blog" className="footer_actions_item">
              <i className="fa-solid fa-heart"></i>
            </Link>
            <Link to="/about" className="footer_actions_item">
              <i className="fa-solid fa-plus"></i>
            </Link>
          </div>

          <p className="peragraph">Terms of service Privacy policy Cookie policy.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
