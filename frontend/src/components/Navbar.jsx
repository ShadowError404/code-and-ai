import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useLocation } from 'react-router-dom'
import { HiOutlineBars3 } from "react-icons/hi2";

/**
 * Navbar — Shared top navigation.
 *
 * Responsibilities:
 *  - Renders the brand logo (links to Home).
 *  - Renders nav links using React Router's <NavLink> so the
 *    "active" class is applied automatically based on the current URL.
 *  - Renders Login / Sign Up CTA buttons.
 *
 * Props: none (layout-level singleton).
 */
export default function Navbar() {
   const [menuOpen, setMenuOpen] = useState(false)
   const location = useLocation()

   const isHome = location.pathname === '/'


  return (
   
    <nav className="navbar navbar-expand-lg navbar-dark bg-transparent px-3 py-3 ">
      <div className="container">
        <Link className="navbar-brand fw-bold fs-4" to="/">Code &amp; AI</Link>

    <button  
           className={`mobile-menu-btn ${isHome ? 'light' : 'dark'}`}
               onClick={() => setMenuOpen(true)}
>

   <HiOutlineBars3 size={30} />
</button>
         
        <div className="collapse navbar-collapse" id="navMenu">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
            {[
              { to: '/',           label: 'Home' },
              { to: '/about',      label: 'About' },
              { to: '/categories', label: 'Categories' },
              { to: '/contact',    label: 'Contact' },
            ].map(({ to, label }) => (
              <li className="nav-item" key={to}>
                <NavLink
                  className={({ isActive }) =>
                    `nav-link${isActive ? ' active' : ''}`
                  }
                  to={to}
                  end={to === '/'}
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="d-flex gap-2">
            <Link className="btn btn-outline-light" to="/login">Login</Link>
            <Link className="btn btn-primary"        to="/signup">Sign Up</Link>
          </div>
        </div>
        {menuOpen && (
  <div className="mobile-drawer">
    <button
      className="close-btn"
      onClick={() => setMenuOpen(false)}
    >
      ✕
    </button>

    <NavLink to="/" onClick={() => setMenuOpen(false)}>
      Home
    </NavLink>

    <NavLink to="/about" onClick={() => setMenuOpen(false)}>
      About
    </NavLink>

    <NavLink to="/categories" onClick={() => setMenuOpen(false)}>
      Categories
    </NavLink>

    <NavLink to="/contact" onClick={() => setMenuOpen(false)}>
      Contact
    </NavLink>

    <hr />

    <Link to="/login" onClick={() => setMenuOpen(false)}>
      Login
    </Link>

    <Link to="/signup" onClick={() => setMenuOpen(false)}>
      Sign Up
    </Link>
  </div>
)}
      </div>
    </nav>
  )
}