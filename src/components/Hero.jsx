import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "./Hero.css";
import bgVideo from "./video/video3.mp4";

export default function Hero({ onOpenConsultation }) {
  const { t } = useTranslation();

  return (
    <section className="hero">
      <video className="bg-video" autoPlay muted loop playsInline>
        <source src={bgVideo} type="video/mp4" />
      </video>

      <div className="overlay"></div>
      <div className="glow-layer"></div>

      <div className="hero-content">
        <h1>
          {t("hero.title")}
          <br />
          <span className="hero-subtitle">{t("hero.subtitle")}</span>
        </h1>

        <p className="hero-description">
          {t("hero.text")}
        </p>

        <div className="hero-buttons">
          <button className="hero-btn" onClick={onOpenConsultation}>
            {t("hero.consultation")}
          </button>

          <Link to="/services" className="hero-btn hero-btn-secondary">
            {t("hero.services")}
          </Link>
        </div>
      </div>
    </section>
  );
}