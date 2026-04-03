import React, { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ContactBlock from "../components/ContactBlock";
import "./Services.css";

import service1 from "../components/images/img.jpeg";
import service2 from "../components/images/img1.jpeg";
import service3 from "../components/images/img2.jpeg";
import service4 from "../components/images/img3.jpeg";
import service5 from "../components/images/img4.jpeg";

import sensor1 from "../components/images/img5.jpeg";
import sensor2 from "../components/images/img6.jpeg";
import sensor3 from "../components/images/img7.jpeg";
import sensor4 from "../components/images/img8.jpeg";
import sensor5 from "../components/images/img9.jpeg";

export default function Services({ onOpenConsultation, onOpenRequest }) {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState("all");

  const services = [
    {
      id: "service-1",
      type: "service",
      title: t("servicesPage.s1Title"),
      description: t("servicesPage.s1Text"),
      image: service1,
      tag: t("servicesPage.serviceTag"),
    },
    {
      id: "service-2",
      type: "service",
      title: t("servicesPage.s2Title"),
      description: t("servicesPage.s2Text"),
      image: service2,
      tag: t("servicesPage.serviceTag"),
    },
    {
      id: "service-3",
      type: "service",
      title: t("servicesPage.s3Title"),
      description: t("servicesPage.s3Text"),
      image: service3,
      tag: t("servicesPage.serviceTag"),
    },
    {
      id: "service-4",
      type: "service",
      title: t("servicesPage.s4Title"),
      description: t("servicesPage.s4Text"),
      image: service4,
      tag: t("servicesPage.serviceTag"),
    },
    {
      id: "service-5",
      type: "service",
      title: t("servicesPage.s5Title"),
      description: t("servicesPage.s5Text"),
      image: service5,
      tag: t("servicesPage.serviceTag"),
    },
  ];

  const sensors = [
    {
      id: "sensor-1",
      type: "sensor",
      title: t("servicesPage.d1Title"),
      description: t("servicesPage.d1Text"),
      image: sensor1,
      tag: t("servicesPage.sensorTag"),
    },
    {
      id: "sensor-2",
      type: "sensor",
      title: t("servicesPage.d2Title"),
      description: t("servicesPage.d2Text"),
      image: sensor2,
      tag: t("servicesPage.sensorTag"),
    },
    {
      id: "sensor-3",
      type: "sensor",
      title: t("servicesPage.d3Title"),
      description: t("servicesPage.d3Text"),
      image: sensor3,
      tag: t("servicesPage.sensorTag"),
    },
    {
      id: "sensor-4",
      type: "sensor",
      title: t("servicesPage.d4Title"),
      description: t("servicesPage.d4Text"),
      image: sensor4,
      tag: t("servicesPage.sensorTag"),
    },
    {
      id: "sensor-5",
      type: "sensor",
      title: t("servicesPage.d5Title"),
      description: t("servicesPage.d5Text"),
      image: sensor5,
      tag: t("servicesPage.sensorTag"),
    },
  ];

  const allItems = [
    services[0],
    sensors[0],
    services[1],
    sensors[1],
    services[2],
    sensors[2],
    services[3],
    sensors[3],
    services[4],
    sensors[4],
  ];

  const filteredItems = useMemo(() => {
    if (activeTab === "services") return services;
    if (activeTab === "sensors") return sensors;
    return allItems;
  }, [activeTab, t]);

  return (
    <>
      <Navbar onOpenConsultation={onOpenConsultation} />

      <main className="services-page">
        <section className="services-hero">
          <div className="services-hero-glow services-hero-glow-left" />
          <div className="services-hero-glow services-hero-glow-right" />

          <div className="services-container">
            <div className="services-heading">
              <h1>{t("servicesPage.title")}</h1>
              <p>{t("servicesPage.text")}</p>
            </div>

            <div className="services-tabs">
              <button
                type="button"
                className={`services-tab ${activeTab === "all" ? "active" : ""}`}
                onClick={() => setActiveTab("all")}
              >
                {t("servicesPage.all")}
              </button>

              <button
                type="button"
                className={`services-tab ${activeTab === "services" ? "active" : ""}`}
                onClick={() => setActiveTab("services")}
              >
                {t("servicesPage.services")}
              </button>

              <button
                type="button"
                className={`services-tab ${activeTab === "sensors" ? "active" : ""}`}
                onClick={() => setActiveTab("sensors")}
              >
                {t("servicesPage.sensors")}
              </button>
            </div>

            <div className="services-grid">
              {filteredItems.map((item) => (
                <article key={item.id} className="service-card">
                  <div
                    className="service-card-image"
                    style={{ backgroundImage: `url(${item.image})` }}
                  />
                  <div className="service-card-overlay" />

                  <div className="service-card-content">
                    <span className="service-card-tag">{item.tag}</span>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <ContactBlock
        onOpenConsultation={onOpenConsultation}
        onOpenRequest={onOpenRequest}
      />
      <Footer />
    </>
  );
}