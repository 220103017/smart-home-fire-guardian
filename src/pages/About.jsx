import React from "react";
import { useTranslation } from "react-i18next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ContactBlock from "../components/ContactBlock";
import "./About.css";

import member1 from "../components/images/img10.jpeg";
import member2 from "../components/images/img11.jpeg";
import member3 from "../components/images/img12.jpeg";
import member4 from "../components/images/img13.jpeg";

export default function About({ onOpenConsultation, onOpenRequest }) {
  const { t } = useTranslation();

  const team = [
    {
      id: 1,
      name: "Мұратбек Есіл",
      role: t("aboutPage.role1"),
      description: t("aboutPage.desc1"),
      image: null,
    },
    {
      id: 2,
      name: "Амантаева Жансая",
      role: t("aboutPage.role2"),
      description: t("aboutPage.desc2"),
      image: member1,
    },
    {
      id: 3,
      name: "Ырысбай Амина",
      role: t("aboutPage.role3"),
      description: t("aboutPage.desc3"),
      image: null,
    },
    {
      id: 4,
      name: "Тұрсынова Алия",
      role: t("aboutPage.role4"),
      description: t("aboutPage.desc4"),
      image: member3,
    },
    {
      id: 5,
      name: "Теңгізбай Жайна",
      role: t("aboutPage.role5"),
      description: t("aboutPage.desc5"),
      image: member4,
    },
  ];

  return (
    <>
      <Navbar onOpenConsultation={onOpenConsultation} />

      <main className="about-page">
        <section className="about-hero">
          <div className="about-hero-glow about-hero-glow-left" />
          <div className="about-hero-glow about-hero-glow-right" />

          <div className="about-container">

            <div className="about-hero-heading">

              <h1 className="about-animated-title">
                {t("aboutPage.title1")}
                <span>{t("aboutPage.title2")}</span>
              </h1>

              <p className="about-hero-text">{t("aboutPage.text")}</p>
            </div>
          </div>
        </section>

        <section className="about-story">
          <div className="about-container">
            <div className="about-story-grid">
              <div className="about-story-card">
                <span className="about-section-tag">{t("aboutPage.aboutTag")}</span>
                <h2>{t("aboutPage.aboutTitle")}</h2>
                <p>{t("aboutPage.aboutText1")}</p>
                <p>{t("aboutPage.aboutText2")}</p>
              </div>

              <div className="about-story-card">
                <span className="about-section-tag">{t("aboutPage.missionTag")}</span>
                <h2>{t("aboutPage.missionTitle")}</h2>
                <p>{t("aboutPage.missionText1")}</p>
                <p>{t("aboutPage.missionText2")}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="about-team">
          <div className="about-container">
            <div className="about-team-heading">
              <span className="about-section-tag">{t("aboutPage.teamTag")}</span>
              <h2>{t("aboutPage.teamTitle")}</h2>
              <p>{t("aboutPage.teamText")}</p>
            </div>

            <div className="about-team-grid">
              {team.map((member) => (
                <article className="team-card" key={member.id}>
                  <div className="team-card-media">
                    {member.image ? (
                      <div
                        className="team-card-image"
                        style={{ backgroundImage: `url(${member.image})` }}
                      />
                    ) : (
                      <div className="team-card-image team-card-image-placeholder">
                        <span>{t("aboutPage.photoPlaceholder")}</span>
                      </div>
                    )}
                    <div className="team-card-overlay" />
                  </div>

                  <div className="team-card-content">
                    <h3>{member.name}</h3>
                    <span className="team-card-role">{member.role}</span>
                    <p>{member.description}</p>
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