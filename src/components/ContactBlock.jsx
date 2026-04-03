import React from "react";
import { useTranslation } from "react-i18next";
import "./ContactBlock.css";

export default function ContactBlock({
  onOpenConsultation,
  onOpenRequest,
}) {
  const { t } = useTranslation();

  return (
    <section className="contact-block-section">
      <div className="contact-frame">
        <span className="frame-corner frame-corner-top-left" />
        <span className="frame-corner frame-corner-top-right" />
        <span className="frame-corner frame-corner-bottom-left" />
        <span className="frame-corner frame-corner-bottom-right" />

        <div className="contact-block-card">
          <div className="contact-block-top">
            <span className="contact-block-label">Smart Home Fire Guardian</span>

            <div className="contact-block-arrow" aria-hidden="true">
              <span className="contact-block-arrow-line" />
              <span className="contact-block-arrow-head" />
            </div>
          </div>

          <div className="contact-block-content">
            <h2>{t("home.contactTitle")}</h2>
            <p>{t("home.contactText")}</p>

            <div className="contact-block-buttons">
              <button
                type="button"
                className="contact-action-btn"
                onClick={() => {
                  if (onOpenRequest) onOpenRequest();
                }}
              >
                {t("home.leaveRequest")}
              </button>

              <button
                type="button"
                className="contact-action-btn secondary"
                onClick={() => {
                  if (onOpenConsultation) onOpenConsultation();
                }}
              >
                {t("nav.consultation")}
              </button>
            </div>
          </div>

          <div className="contact-block-glow" />
        </div>
      </div>
    </section>
  );
}