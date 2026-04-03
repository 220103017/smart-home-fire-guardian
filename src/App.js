import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Services from "./pages/Services";
import About from "./pages/About";
import Contacts from "./pages/Contacts";
import ConsultationModal from "./components/ConsultationModal";
import ScrollToTop from "./components/ScrollToTop";
import "./index.css";

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState("consultation");

  const openConsultation = () => {
    setModalType("consultation");
    setIsModalOpen(true);
  };

  const openRequest = () => {
    setModalType("request");
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <BrowserRouter>
      <ScrollToTop />

      <Routes>
        <Route
          path="/"
          element={
            <Home
              onOpenConsultation={openConsultation}
              onOpenRequest={openRequest}
            />
          }
        />

        <Route
          path="/services"
          element={
            <Services
              onOpenConsultation={openConsultation}
              onOpenRequest={openRequest}
            />
          }
        />

        <Route
          path="/about"
          element={
            <About
              onOpenConsultation={openConsultation}
              onOpenRequest={openRequest}
            />
          }
        />

        <Route
          path="/contacts"
          element={
            <Contacts
              onOpenConsultation={openConsultation}
              onOpenRequest={openRequest}
            />
          }
        />
      </Routes>

      <ConsultationModal
        isOpen={isModalOpen}
        onClose={closeModal}
        type={modalType}
      />
    </BrowserRouter>
  );
}