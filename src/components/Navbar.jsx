import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav id="navbar">
      <div className="container">
        <div className="nav_wrapper">
          <div className="logo">
            <Link to="/">
              <img src="/images/logo.png" alt="logo" />
            </Link>
          </div>

          <div className="menu">
            <ul>
              <li>
                <NavLink to="/" end>
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/travel">Travel</NavLink>
              </li>
              <li>
                <NavLink to="/blog">Blog</NavLink>
              </li>
              <li>
                <NavLink to="/about">About</NavLink>
              </li>
              <li>
                <NavLink to="/contact">Contact</NavLink>
              </li>
            </ul>
          </div>

          <div className="nav_actions">
            <Link to="/contact" className="nav_actions_item" title="Message Us">
              <i className="fa-solid fa-message"></i>
            </Link>
            <Link to="/travel" className="nav_actions_item" title="Explore Trips">
              <i className="fa-solid fa-paper-plane"></i>
            </Link>
            <Link to="/blog" className="nav_actions_item" title="Travel Stories">
              <i className="fa-solid fa-heart"></i>
            </Link>
            <Link to="/about" className="nav_actions_item" title="More Info">
              <i className="fa-solid fa-plus"></i>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
