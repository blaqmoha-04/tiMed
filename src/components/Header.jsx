import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useTheme } from "../hooks/useTheme";
import { GeometryField } from "./GeometryField";

export function Header() {
  const { isDark, toggleTheme } = useTheme();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const savedScrollY = useRef(0);

  function openMenu() {
    savedScrollY.current = window.scrollY;
    setMenuOpen(true);
    document.documentElement.classList.add("nav-open");
    window.scrollTo(0, savedScrollY.current);
  }

  function closeMenu() {
    if (!menuOpen) return;
    setMenuOpen(false);
    document.documentElement.classList.remove("nav-open");
    window.scrollTo(0, savedScrollY.current);
  }

  useEffect(() => {
    if (!menuOpen) return;

    function onKeyDown(e) {
      if (e.key === "Escape") closeMenu();
    }

    function onResize() {
      if (window.innerWidth > 650) closeMenu();
    }

    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
    document.documentElement.classList.remove("nav-open");
  }, [pathname]);

  useEffect(() => {
    return () => document.documentElement.classList.remove("nav-open");
  }, []);

  return (
    <>
      <header className="site-header geometry-surface">
        <Link className="wordmark" to="/" aria-label="Portfolio home">
          <span className="wordmark-name">PORTFOLIO.</span>
        </Link>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-nav"
          onClick={() => (menuOpen ? closeMenu() : openMenu())}
        >
          <span className="menu-toggle-label">Menu</span>
          <span className="menu-toggle-icon" aria-hidden="true">
            <i />
            <i />
          </span>
        </button>

        <nav
          className={`primary-nav geometry-surface ${menuOpen ? "is-open" : ""}`}
          id="primary-nav"
          aria-label="Main navigation"
        >
          <NavLink to="/" end onClick={closeMenu}>
            Home
          </NavLink>
          <NavLink to="/projects" onClick={closeMenu}>
            Projects
          </NavLink>
          <NavLink to="/about" onClick={closeMenu}>
            About
          </NavLink>
          <NavLink to="/contact" onClick={closeMenu}>
            Contact
          </NavLink>

          <button
            className="theme-toggle"
            type="button"
            aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
            aria-pressed={isDark}
            onClick={toggleTheme}
          >
            <span className="theme-icon" aria-hidden="true">
              <svg
                className="icon-moon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20.1 15.4A8.5 8.5 0 0 1 8.6 3.9 8.5 8.5 0 1 0 20.1 15.4Z" />
              </svg>
              <svg
                className="icon-sun"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
              </svg>
            </span>
          </button>

          <GeometryField layoutIndex={2} />
        </nav>

        <GeometryField layoutIndex={1} />
      </header>

      <div
        className="mobile-menu-backdrop"
        aria-hidden="true"
        onClick={closeMenu}
      />
    </>
  );
}
