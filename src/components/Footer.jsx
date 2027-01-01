import { Link } from "react-router-dom";
import { GeometryField } from "./GeometryField";

export function Footer() {
  const year = new Date().getFullYear();

  function scrollToTop(e) {
    e.preventDefault();
    const reduceMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }

  return (
    <footer className="site-footer geometry-surface">
      <Link
        className="wordmark footer-wordmark"
        to="/"
        aria-label="tiMed.dev, back to home"
      >
        <span className="wordmark-name">
          tiMed<span className="wordmark-dot">.</span>dev
        </span>
      </Link>

      <p className="footer-credit">
        Developed by <span>Sadik Tijani Mohammed</span>
      </p>

      <a className="back-top mono" href="#top" onClick={scrollToTop}>
        Back to top
      </a>

      <div className="footer-meta">
        <nav className="footer-contact" aria-label="Contact">
          <a
            className="footer-whatsapp"
            href="https://wa.me/233244726234"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Message me on WhatsApp"
          >
            <img src="/tiMed/assets/icons/whatsapp.svg" alt="" />
          </a>
        </nav>
        <span className="footer-year mono">
          © <span id="year">{year}</span>
        </span>
      </div>

      <GeometryField layoutIndex={2} />
    </footer>
  );
}
