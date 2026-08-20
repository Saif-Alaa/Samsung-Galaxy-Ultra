import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import './Navbar.css';

const Navbar = () => {
  return (
    <header className="navbar-custom">

      <nav className="navbar navbar-expand-lg navbar-dark">

        <div className="container-fluid px-4 px-lg-5">

          {/* Logo */}

          <a
            className="navbar-brand navbar-brand-custom"
            href="#"
          >
            SAMSUNG
          </a>


          {/* Mobile button */}

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarContent"
            aria-controls="navbarContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <i className="bi bi-list text-white"></i>
          </button>


          {/* Menu */}

          <div
            className="collapse navbar-collapse"
            id="navbarContent"
          >

            <ul className="navbar-nav mx-auto navbar-links">

              <li className="nav-item">
                <a className="nav-link" href="#">
                  Store
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#">
                  Galaxy
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#">
                  Accessories
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#">
                  Support
                </a>
              </li>

            </ul>


            {/* Icons */}

            <div className="navbar-icons">

              <a href="#">
                <i className="bi bi-search"></i>
              </a>

              <a href="#">
                <i className="bi bi-bag"></i>
              </a>

            </div>

          </div>

        </div>

      </nav>

    </header>
  );
};

export default Navbar;