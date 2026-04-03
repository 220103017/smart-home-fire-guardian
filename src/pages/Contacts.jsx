import React from "react";
import { useTranslation } from "react-i18next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./Contacts.css";

export default function Contacts({ onOpenConsultation, onOpenRequest }) {
  const { t } = useTranslation();

  return (
    <>
      <Navbar onOpenConsultation={onOpenConsultation} />

      <main className="contacts-page">
        <section className="contacts-hero">
          <div className="contacts-hero-glow contacts-hero-glow-left" />
          <div className="contacts-hero-glow contacts-hero-glow-right" />

          <div className="contacts-container">
            <h1>{t("contactsPage.title")}</h1>
            <p>{t("contactsPage.text")}</p>

            <button className="contacts-hero-btn" onClick={onOpenConsultation}>
              {t("contactsPage.heroButton")}
            </button>
          </div>
        </section>

        <section className="contacts-main">
          <div className="contacts-container contacts-grid">
            <div className="contacts-info-card">
              <span className="contacts-section-tag">{t("contactsPage.tag")}</span>
              <h2>{t("contactsPage.contactTitle")}</h2>

              <div className="contact-item">
                <span>{t("contactsPage.phone")}</span>
                <a href="tel:+77759467052">+7 775 946 7052</a>
              </div>

              <div className="contact-item">
                <span>{t("contactsPage.email")}</span>
                <a href="mailto:smarthomeguardian.project@gmail.com">
                  smarthomeguardian.project@gmail.com
                </a>
              </div>

              <div className="contact-item">
                <span>{t("contactsPage.location")}</span>
                <p>{t("contactsPage.locationValue")}</p>
              </div>

              <div className="contact-item">
                <span>{t("contactsPage.format")}</span>
                <p>{t("contactsPage.formatValue")}</p>
              </div>
            </div>

            <div className="contacts-cta-card">
              <div className="contacts-cta-overlay" />

              <div className="contacts-cta-content">

                <h2>{t("contactsPage.ctaTitle")}</h2>
                <p>{t("contactsPage.ctaText")}</p>

                <div className="contacts-cta-buttons">
                  <button className="contacts-card-btn" onClick={onOpenRequest}>
                    {t("home.leaveRequest")}
                  </button>

                  <button
                    className="contacts-card-btn secondary"
                    onClick={onOpenConsultation}
                  >
                    {t("nav.consultation")}
                  </button>
                </div>
              </div>

              <div className="contacts-cta-glow" />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}