import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";
import { FaShoppingCart, FaUser, FaBars, FaTimes } from "react-icons/fa";
import API from "../../api";

const Navbar = ({ cartItems }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Add this line
  const navigate = useNavigate();

  // Check if user is logged in based on token
  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token); // Now this should work
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 10;
      setIsScrolled(scrolled);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLoginClick = () => {
    if (isLoggedIn) {
      localStorage.removeItem("token");
      setIsLoggedIn(false);
      setIsDropdownOpen(false);
      navigate("/");
    } else {
      navigate("/login");
    }
  };

  const handleNavClick = (href) => {
    setIsMenuOpen(false);
    if (href.startsWith("/#")) {
      const id = href.split("#")[1];
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const navLinks = [
    { name: "Home", href: "/#home" },
    { name: "Category", href: "/#category" },
    { name: "Product", href: "/#product" },
    { name: "Collection", href: "/#collection" },
    { name: "Contact", href: "/#contact" },
    { name: "About Us", href: "/#about-us" },
  ];

  return (
    <nav className={`navbar-main ${isScrolled ? "scrolled shrunk" : ""}`}>
      <div className="navbar-container">
        {/* Logo */}
        <div className="navbar-logo">
          <Link to="/" className="logo-text">
            Gift Hub
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="navbar-desktop-nav">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className="nav-link"
              onClick={() => handleNavClick(link.href)}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Right Side Icons */}
        <div className="navbar-icons">
          <div className="account-dropdown">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="icon-button"
            >
              <FaUser className="nav-icon" />
            </button>
            {isDropdownOpen && (
              <div className="dropdown-menu">
                <Link to="/account" className="dropdown-item">My Account</Link>
                <Link to="/orders" className="dropdown-item">Orders</Link>
                {!isLoggedIn && (
                  <Link to="/register" className="dropdown-item">Register</Link>
                )}
                <Link
                  to="#"
                  className="dropdown-item"
                  onClick={handleLoginClick}
                >
                  {isLoggedIn ? "Logout" : "Sign In"}
                </Link>
              </div>
            )}
          </div>

          <Link to="/cart" className="icon-button cart-icon">
            <FaShoppingCart className="nav-icon" />
            {cartItems > 0 && <span className="cart-badge">{cartItems}</span>}
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="mobile-menu-button"
        >
          {isMenuOpen ? (
            <FaTimes className="menu-icon" />
          ) : (
            <FaBars className="menu-icon" />
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="mobile-nav">
          <div className="mobile-nav-content">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className="mobile-nav-link"
                onClick={() => handleNavClick(link.href)}
              >
                {link.name}
              </Link>
            ))}
            <div className="mobile-nav-icons">
              <Link to="/account" className="mobile-nav-icon">
                <FaUser className="mobile-icon" />
                <span>My Account</span>
              </Link>
              <Link to="/orders" className="mobile-nav-icon">
                <FaUser className="mobile-icon" />
                <span>Orders</span>
              </Link>
              {!isLoggedIn && (
                <Link to="/register" className="mobile-nav-icon">
                  <FaUser className="mobile-icon" />
                  <span>Register</span>
                </Link>
              )}
              <Link
                to="#"
                className="mobile-nav-icon"
                onClick={handleLoginClick}
              >
                <FaUser className="mobile-icon" />
                <span>{isLoggedIn ? "Logout" : "Sign In"}</span>
              </Link>
              <Link to="/cart" className="mobile-nav-icon">
                <FaShoppingCart className="mobile-icon" />
                <span>Cart</span>
                {cartItems > 0 && (
                  <span className="mobile-cart-badge">{cartItems}</span>
                )}
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;