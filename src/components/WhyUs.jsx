import React, { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import "./WhyUs.css";

export default function WhyUs() {
  const { t } = useTranslation();
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const current = ref.current;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
      },
      { threshold: 0.3 }
    );

    if (current) observer.observe(current);

    return () => {
      if (current) observer.unobserve(current);
    };
  }, []);

  return (
    <section className="whyus-section" ref={ref}>
      <div className="cursor-glow" />

      <div className="whyus-container">

        <h2 className={`whyus-title ${visible ? "show delay2" : ""}`}>
          {t("home.whyTitle")}
        </h2>

        <div className={`whyus-content ${visible ? "show" : ""}`}>
          <div className={`whyus-line ${visible ? "show delay3" : ""}`}>
            {t("home.why1")}
          </div>

          <div className={`whyus-line ${visible ? "show delay4" : ""}`}>
            {t("home.why2")}
          </div>

          <div className={`whyus-line ${visible ? "show delay5" : ""}`}>
            {t("home.why3")}
          </div>

          <div className={`whyus-line ${visible ? "show delay6" : ""}`}>
            {t("home.why4")}
          </div>
        </div>
      </div>
    </section>
  );
}