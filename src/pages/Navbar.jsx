import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X, ShoppingBag } from "lucide-react";

const navLinks = [
  { name: "Home",     path: "/" },
  { name: "Products", path: "/Product" },
  { name: "Reviews",  path: "/Review" },
  { name: "About",    path: "/About" },
  { name: "Contact",  path: "/Contact" },
];

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Inter:wght@400;500;600&display=swap');

  :root {
    --walnut:  #3B2A1A;
    --oak:     #7B5B3A;
    --linen:   #F5F0E8;
    --ash:     #E8E0D4;
    --gold:    rgb(196, 154, 60);
    --white:   #FDFCFA;
  }

  /* ── BASE ── */
  .nb {
    position: fixed; top: 0; left: 0; right: 0; z-index: 200;
    font-family: 'Inter', sans-serif;
    transition: background 0.35s, box-shadow 0.35s;
  }
  .nb--scrolled {
    background: rgba(253, 252, 250, 0.97);
    backdrop-filter: blur(16px);
    box-shadow: 0 1px 0 var(--ash), 0 4px 24px rgba(59,42,26,0.07);
  }
  .nb--top {
    background: transparent;
  }

  /* ── INNER ── */
  .nb__inner {
    max-width: 1280px; margin: 0 auto;
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 48px; height: 72px;
  }

  /* ── LOGO ── */
  .nb__logo {
    text-decoration: none;
    display: flex; align-items: baseline; gap: 2px;
    font-family: 'Playfair Display', serif;
    font-size: 22px; font-weight: 700;
    color: var(--walnut); letter-spacing: 0.5px;
    flex-shrink: 0;
  }
  .nb__logo-accent { color: var(--gold); }
  .nb__logo-dot {
    width: 6px; height: 6px; border-radius: 50%;
    background: var(--gold); margin: 0 1px 2px;
    display: inline-block;
  }

  /* ── DESKTOP LINKS ── */
  .nb__links {
    display: flex; align-items: center; gap: 4px;
    list-style: none; margin: 0; padding: 0;
  }
  .nb__link {
    position: relative;
    text-decoration: none;
    font-size: 13px; font-weight: 500;
    color: var(--oak);
    letter-spacing: 0.8px; text-transform: uppercase;
    padding: 8px 14px;
    transition: color 0.2s;
  }
  .nb__link::after {
    content: '';
    position: absolute; bottom: 2px; left: 14px; right: 14px; height: 1px;
    background: var(--gold); transform: scaleX(0);
    transform-origin: left; transition: transform 0.25s ease;
  }
  .nb__link:hover { color: var(--walnut); }
  .nb__link:hover::after { transform: scaleX(1); }
  .nb__link--active { color: var(--walnut); }
  .nb__link--active::after { transform: scaleX(1); }

  /* ── RIGHT ACTIONS ── */
  .nb__actions { display: flex; align-items: center; gap: 12px; flex-shrink: 0; }

  .nb__icon-btn {
    position: relative;
    background: none; border: none; cursor: pointer;
    color: var(--oak); padding: 8px;
    transition: color 0.2s; display: flex; align-items: center;
  }
  .nb__icon-btn:hover { color: var(--walnut); }
  .nb__badge {
    position: absolute; top: 4px; right: 4px;
    width: 8px; height: 8px; border-radius: 50%;
    background: var(--gold); border: 1.5px solid var(--white);
  }

  .nb__cta {
    display: flex; align-items: center; gap: 8px;
    background: var(--walnut); color: var(--linen);
    border: none; cursor: pointer;
    font-family: 'Inter', sans-serif;
    font-size: 11px; font-weight: 600;
    letter-spacing: 2px; text-transform: uppercase;
    padding: 11px 24px;
    transition: background 0.25s, transform 0.15s;
    text-decoration: none;
  }
  .nb__cta:hover { background: var(--gold); color: var(--walnut); transform: translateY(-1px); }
  .nb__cta:active { transform: translateY(0); }

  /* ── HAMBURGER ── */
  .nb__burger {
    display: none;
    background: none; border: none; cursor: pointer;
    color: var(--walnut); padding: 6px;
    transition: color 0.2s;
  }
  .nb__burger:hover { color: var(--gold); }

  /* ── MOBILE DRAWER ── */
  .nb__drawer-overlay {
    display: none;
    position: fixed; inset: 0; z-index: 190;
    background: rgba(59, 42, 26, 0.4);
    backdrop-filter: blur(2px);
    opacity: 0; transition: opacity 0.3s;
  }
  .nb__drawer-overlay--open { opacity: 1; }

  .nb__drawer {
    position: fixed; top: 0; right: 0; bottom: 0; z-index: 195;
    width: min(320px, 85vw);
    background: var(--white);
    display: flex; flex-direction: column;
    transform: translateX(100%);
    transition: transform 0.35s cubic-bezier(0.4, 0, 0.2, 1);
    box-shadow: -8px 0 40px rgba(59,42,26,0.15);
  }
  .nb__drawer--open { transform: translateX(0); }

  .nb__drawer-header {
    display: flex; justify-content: space-between; align-items: center;
    padding: 24px 28px;
    border-bottom: 1px solid var(--ash);
  }
  .nb__drawer-logo {
    font-family: 'Playfair Display', serif;
    font-size: 18px; font-weight: 700; color: var(--walnut);
  }
  .nb__drawer-logo span { color: var(--gold); }
  .nb__close-btn {
    background: none; border: none; cursor: pointer;
    color: var(--oak); padding: 4px; transition: color 0.2s;
    display: flex; align-items: center;
  }
  .nb__close-btn:hover { color: var(--walnut); }

  .nb__drawer-links {
    flex: 1; padding: 16px 0;
    list-style: none; margin: 0;
    overflow-y: auto;
  }
  .nb__drawer-link {
    display: flex; align-items: center; justify-content: space-between;
    padding: 16px 28px;
    text-decoration: none;
    font-size: 15px; font-weight: 500;
    color: var(--oak);
    border-bottom: 1px solid var(--ash);
    transition: background 0.2s, color 0.2s;
  }
  .nb__drawer-link::after { content: '→'; font-size: 14px; opacity: 0.4; transition: opacity 0.2s, transform 0.2s; }
  .nb__drawer-link:hover { background: var(--linen); color: var(--walnut); }
  .nb__drawer-link:hover::after { opacity: 1; transform: translateX(4px); }
  .nb__drawer-link--active {
    background: var(--linen); color: var(--walnut);
    border-left: 3px solid var(--gold);
    padding-left: 25px;
  }
  .nb__drawer-link--active::after { opacity: 1; }

  .nb__drawer-footer {
    padding: 24px 28px;
    border-top: 1px solid var(--ash);
    display: flex; flex-direction: column; gap: 12px;
  }
  .nb__drawer-cta {
    display: block; text-align: center;
    background: var(--walnut); color: var(--linen);
    text-decoration: none;
    font-family: 'Inter', sans-serif;
    font-size: 11px; font-weight: 600;
    letter-spacing: 2px; text-transform: uppercase;
    padding: 15px 24px;
    transition: background 0.25s;
    border: none; cursor: pointer; width: 100%;
  }
  .nb__drawer-cta:hover { background: var(--gold); color: var(--walnut); }
  .nb__drawer-tagline {
    text-align: center; font-size: 11px;
    color: var(--oak); letter-spacing: 1px;
  }

  /* ── RESPONSIVE ── */
  @media (max-width: 900px) {
    .nb__inner { padding: 0 20px; }
    .nb__links, .nb__cta { display: none; }
    .nb__burger { display: flex; }
    .nb__drawer-overlay { display: block; }
    .nb__icon-btn { display: none; }
  }

  @media (max-width: 480px) {
    .nb__inner { height: 60px; }
  }
`;

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when drawer open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  const close = () => setIsOpen(false);

  return (
    <>
      <style>{styles}</style>

      <nav className={`nb ${scrolled ? "nb--scrolled" : "nb--top"}`}>
        <div className="nb__inner">

          {/* Logo */}
          <NavLink to="/" className="nb__logo" onClick={close}>
            Kāṭh<span className="nb__logo-accent">Works</span>
            <span className="nb__logo-dot" />
          </NavLink>

          {/* Desktop Links */}
          <ul className="nb__links">
            {navLinks.map((link) => (
              <li key={link.name}>
                <NavLink
                  to={link.path}
                  className={({ isActive }) =>
                    `nb__link${isActive ? " nb__link--active" : ""}`
                  }
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Desktop Right Actions */}
          <div className="nb__actions">
            <button className="nb__icon-btn" aria-label="Cart">
              <ShoppingBag size={20} />
              <span className="nb__badge" />
            </button>
            <NavLink to="/Contact" className="nb__cta">
              Get a Quote
            </NavLink>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="nb__burger"
            onClick={() => setIsOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={26} />
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Overlay */}
      <div
        className={`nb__drawer-overlay${isOpen ? " nb__drawer-overlay--open" : ""}`}
        onClick={close}
        aria-hidden="true"
      />

      {/* Mobile Drawer */}
      <div
        className={`nb__drawer${isOpen ? " nb__drawer--open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        <div className="nb__drawer-header">
          <div className="nb__drawer-logo">
            Kāṭh<span>Works</span>
          </div>
          <button className="nb__close-btn" onClick={close} aria-label="Close menu">
            <X size={22} />
          </button>
        </div>

        <ul className="nb__drawer-links">
          {navLinks.map((link) => (
            <li key={link.name}>
              <NavLink
                to={link.path}
                onClick={close}
                className={({ isActive }) =>
                  `nb__drawer-link${isActive ? " nb__drawer-link--active" : ""}`
                }
              >
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="nb__drawer-footer">
          <NavLink to="/Contact" className="nb__drawer-cta" onClick={close}>
            Get a Quote
          </NavLink>
          <div className="nb__drawer-tagline">Crafted in Nepal · Est. 1991</div>
        </div>
      </div>
    </>
  );
}