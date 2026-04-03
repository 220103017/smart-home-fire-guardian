import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "./SensorsChain.css";

import sensorMain from "./images/img9.jpeg";
import sensor1 from "./images/img5.jpeg";
import sensor2 from "./images/img6.jpeg";
import sensor3 from "./images/img7.jpeg";
import sensor4 from "./images/img8.jpeg";

export default function SensorsChain() {
  const { t } = useTranslation();

  const sensors = [
    {
      id: 1,
      title: t("sensors.s1Title"),
      description: t("sensors.s1Text"),
      image: sensor1,
    },
    {
      id: 2,
      title: t("sensors.s2Title"),
      description: t("sensors.s2Text"),
      image: sensor2,
    },
    {
      id: 3,
      title: t("sensors.s3Title"),
      description: t("sensors.s3Text"),
      image: sensor3,
    },
    {
      id: 4,
      title: t("sensors.s4Title"),
      description: t("sensors.s4Text"),
      image: sensor4,
    },
    {
      id: 5,
      title: t("sensors.s5Title"),
      description: t("sensors.s5Text"),
      image: sensorMain,
    },
  ];

  const duplicatedSensors = [...sensors, ...sensors];

  return (
    <section className="sensors-chain-section">
      <div className="sensors-chain-header">
        <h2>{t("sensors.title")}</h2>
        <p>{t("sensors.text")}</p>
      </div>

      <div className="sensors-chain-viewport">
        <div className="sensors-chain-track">
          {duplicatedSensors.map((sensor, index) => (
            <div className="sensor-card-wrap" key={`${sensor.id}-${index}`}>
              <Link
                to="/services"
                className="sensor-card-link"
                aria-label={sensor.title}
              >
                <article
                  className="sensor-card"
                  style={{ backgroundImage: `url(${sensor.image})` }}
                >
                  <div className="sensor-card-overlay" />

                  <div className="sensor-card-content">
                    <span className="sensor-card-mini">Sensor</span>
                    <h3>{sensor.title}</h3>
                    <p>{sensor.description}</p>
                  </div>

                  <div className="sensor-card-glow" />
                </article>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}