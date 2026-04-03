import React from "react";
import { useTranslation } from "react-i18next";
import "./Marquee.css";

export default function Marquee() {
  const { t } = useTranslation();
  const text = t("home.marquee");

  return (
    <section className="marquee-section">
      <div className="marquee">
        <div className="marquee-track">
          <span>{text}</span>
          <span>{text}</span>
          <span>{text}</span>
          <span>{text}</span>
        </div>
      </div>
    </section>
  );
}