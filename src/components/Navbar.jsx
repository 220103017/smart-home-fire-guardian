import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "./Navbar.css";

export default function Navbar({ onOpenConsultation }) {
  const { t, i18n } = useTranslation();

  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const langRef = useRef(null);
  const navRef = useRef(null);

  const currentLanguage = i18n.language?.slice(0, 2)?.toUpperCase() || "RU";

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (langRef.current && !langRef.current.contains(event.target)) {
        setIsLangOpen(false);
      }

      if (navRef.current && !navRef.current.contains(event.target)) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLanguageChange = (lang) => {
    i18n.changeLanguage(lang);
    setIsLangOpen(false);
    setIsMobileMenuOpen(false);
  };

  const handleConsultationClick = () => {
    if (onOpenConsultation) {
      onOpenConsultation();
    }
    setIsMobileMenuOpen(false);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="navbar" ref={navRef}>
      <Link to="/" className="logo" onClick={closeMobileMenu}>
        <div className="logo-main">SMART HOME</div>
        <div className="logo-sub">FIRE GUARDIAN</div>
      </Link>

      <div className={`nav-links ${isMobileMenuOpen ? "active" : ""}`}>
        <Link to="/services" onClick={closeMobileMenu}>
          {t("nav.services")}
        </Link>

        <Link to="/about" onClick={closeMobileMenu}>
          {t("nav.about")}
        </Link>

        <Link to="/contacts" onClick={closeMobileMenu}>
          {t("nav.contacts")}
        </Link>

        <button
          type="button"
          className="nav-btn nav-btn-mobile"
          onClick={handleConsultationClick}
        >
          {t("nav.consultation")}
        </button>
      </div>

      <div className="nav-right">
        <div className="lang-dropdown" ref={langRef}>
          <button
            type="button"
            className="lang-btn"
            onClick={() => setIsLangOpen((prev) => !prev)}
          >
            <span>{currentLanguage}</span>
            <span className={`lang-arrow ${isLangOpen ? "open" : ""}`}>⌄</span>
          </button>

          {isLangOpen && (
            <div className="lang-menu">
              <button type="button" onClick={() => handleLanguageChange("ru")}>
                Русский
              </button>
              <button type="button" onClick={() => handleLanguageChange("en")}>
                English
              </button>
              <button type="button" onClick={() => handleLanguageChange("kz")}>
                Қазақша
              </button>
            </div>
          )}
        </div>

        <button
          type="button"
          className="nav-btn nav-btn-desktop"
          onClick={handleConsultationClick}
        >
          {t("nav.consultation")}
        </button>

        <button
          type="button"
          className={`burger ${isMobileMenuOpen ? "open" : ""}`}
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          aria-label="Open menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </div>
  );
}