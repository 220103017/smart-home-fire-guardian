import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import ServicesPreview from "../components/ServicesPreview";
import SensorsChain from "../components/SensorsChain";
import Footer from "../components/Footer";
import ContactBlock from "../components/ContactBlock";
import WhyUs from "../components/WhyUs";
import Marquee from "../components/Marquee";
import "./Home.css";

export default function Home({ onOpenConsultation, onOpenRequest }) {
  return (
    <>
      <Navbar onOpenConsultation={onOpenConsultation} />
      <Hero onOpenConsultation={onOpenConsultation} />

      <ServicesPreview />
      <SensorsChain />
      <WhyUs />
      <Marquee />
      <ContactBlock
        onOpenConsultation={onOpenConsultation}
        onOpenRequest={onOpenRequest}
      />

      <Footer />
    </>
  );
}