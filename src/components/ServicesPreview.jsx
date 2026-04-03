import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "./ServicesPreview.css";

import serviceImage from "./images/img.jpeg";
import img1 from "./images/img1.jpeg";
import img2 from "./images/img2.jpeg";
import img3 from "./images/img3.jpeg";
import img4 from "./images/img4.jpeg";

export default function ServicesPreview() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [activeCard, setActiveCard] = useState(1);

  const cards = [
    {
      id: 1,
      title: t("preview.s1Title"),
      description: t("preview.s1Text"),
      image: img1,
    },
    {
      id: 2,
      title: t("preview.s2Title"),
      description: t("preview.s2Text"),
      image: img2,
    },
    {
      id: 3,
      title: t("preview.s3Title"),
      description: t("preview.s3Text"),
      image: img3,
    },
    {
      id: 4,
      title: t("preview.s4Title"),
      description: t("preview.s4Text"),
      image: img4,
      action: true,
    },
  ];

  return (
    <section className="services-preview-section">
      <div className="services-preview-wrap">
        <div className="services-left-card">
          <img
            src={serviceImage}
            alt={t("preview.leftTitle")}
            className="services-left-image"
          />
          <div className="services-left-overlay"></div>

          <div className="services-left-content">
            <h2>{t("preview.leftTitle")}</h2>
          </div>
        </div>

        <div className="services-right-grid">
          {cards.map((card) => (
            <div
              key={card.id}
              className={`service-mini-card ${
                activeCard === card.id ? "active" : "inactive"
              }`}
              style={{ backgroundImage: `url(${card.image})` }}
              onMouseEnter={() => setActiveCard(card.id)}
              onFocus={() => setActiveCard(card.id)}
              onClick={() => card.action && navigate("/services")}
              tabIndex={0}
              role="button"
              aria-label={card.title}
            >
              <div className="service-mini-overlay"></div>
              <div className="service-mini-glow"></div>

              <div className="service-mini-content">
                <h3>{card.title}</h3>

                <div
                  className={`service-mini-details ${
                    activeCard === card.id ? "show" : ""
                  }`}
                >
                  <p>{card.description}</p>

                  {card.action && (
                    <button
                      className="service-mini-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate("/services");
                      }}
                    >
                      {t("preview.go")}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}