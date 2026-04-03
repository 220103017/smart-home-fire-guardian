import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { submitLead } from "../api/leads";
import "./ConsultationModal.css";

export default function ConsultationModal({ isOpen, onClose, type }) {
  const { t } = useTranslation();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setSuccess(false);
      setLoading(false);
      setForm({
        name: "",
        email: "",
        phone: "",
      });
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      await submitLead({
        type: type || "consultation",
        name: form.name,
        email: form.email,
        phone: form.phone,
        message: "",
        source: "website",
      });

      setSuccess(true);
    } catch (error) {
      alert(error.message || "Ошибка отправки");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="consult-overlay" onClick={onClose}>
      <div className="consult-modal" onClick={(e) => e.stopPropagation()}>
        <button className="consult-close" onClick={onClose}>
          ×
        </button>

        {success ? (
          <div className="consult-success">
            <div className="success-icon">✓</div>

            <h2>{t("modal.successTitle")}</h2>
            <p>{t("modal.successText")}</p>

            <button className="consult-submit" onClick={onClose}>
              {t("modal.close")}
            </button>
          </div>
        ) : (
          <>
            <h2 className="consult-title">
              {type === "request"
                ? t("modal.requestTitle")
                : t("modal.consultationTitle")}
            </h2>

            <p className="consult-subtitle">{t("modal.subtitle")}</p>

            <form className="consult-form" onSubmit={handleSubmit}>
              <input
                name="name"
                className="consult-input consult-input-full"
                type="text"
                placeholder={t("modal.namePlaceholder")}
                value={form.name}
                onChange={handleChange}
                required
              />

              <div className="consult-row">
                <input
                  name="email"
                  className="consult-input"
                  type="email"
                  placeholder={t("modal.emailPlaceholder")}
                  value={form.email}
                  onChange={handleChange}
                  required
                />

                <input
                  name="phone"
                  className="consult-input"
                  type="tel"
                  placeholder={t("modal.phonePlaceholder")}
                  value={form.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="consult-bottom">
                <p className="consult-note">{t("modal.note")}</p>

                <button type="submit" className="consult-submit">
                  {loading ? t("modal.sending") : t("modal.submit")}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}