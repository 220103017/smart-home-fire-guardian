import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "./Footer.css";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="site-footer">
      <div className="footer-shell">
        <div className="footer-main">
          <div className="footer-left">
            <div className="footer-brand">
              <div className="footer-logo-main">SMART HOME</div>
              <div className="footer-logo-sub">FIRE GUARDIAN</div>
            </div>

            <div className="footer-columns">
              <div className="footer-column footer-column-contact">
                <h3>{t("footer.contactTitle")}</h3>

                <a href="tel:+87759467052" className="footer-contact">
                  8 775 946 70 52
                </a>

                <a
                  href="mailto:smarthomeguardian.project@gmail.com"
                  className="footer-contact"
                >
                  smarthomeguardian.project@gmail.com
                </a>
              </div>

              <div className="footer-column footer-column-nav">
                <h3>{t("footer.navTitle")}</h3>
                <Link to="/">{t("nav.contacts") === "Contacts" ? "Home" : t("nav.about") === "О нас" ? "Главная" : "Басты бет"}</Link>
                <Link to="/services">{t("nav.services")}</Link>
                <Link to="/about">{t("nav.about")}</Link>
                <Link to="/contacts">{t("nav.contacts")}</Link>
              </div>
            </div>

            <div className="footer-bottom">
              <p>{t("footer.rights")}</p>
            </div>
          </div>

          <div className="footer-right-card">
            <div className="footer-card-overlay" />

            <div className="footer-card-content">

              <h3>{t("footer.title")}</h3>

              <p>{t("footer.text")}</p>

              <div className="footer-card-buttons">
                <Link to="/services" className="footer-card-btn">
                  {t("footer.services")}
                </Link>

                <Link to="/contacts" className="footer-card-btn secondary">
                  {t("nav.contacts")}
                </Link>
              </div>
            </div>

            <div className="footer-card-glow" />
          </div>
        </div>
      </div>
    </footer>
  );
}