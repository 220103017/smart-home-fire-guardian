import express from "express";
import Lead from "../models/Lead.js";
import { sendTelegramNotification } from "../utils/telegram.js";

const router = express.Router();

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone) {
  return /^[\d+\s\-()]{7,20}$/.test(phone);
}

router.post("/", async (req, res) => {
  try {
    const { type, name, email, phone, message, source } = req.body;

    if (!type || !["consultation", "request", "contact"].includes(type)) {
      return res.status(400).json({
        success: false,
        message: "Некорректный тип заявки",
      });
    }

    if (!name || name.trim().length < 2) {
      return res.status(400).json({
        success: false,
        message: "Введите корректное имя",
      });
    }

    if (!email || !isValidEmail(email)) {
      return res.status(400).json({
        success: false,
        message: "Введите корректный email",
      });
    }

    if (!phone || !isValidPhone(phone)) {
      return res.status(400).json({
        success: false,
        message: "Введите корректный номер телефона",
      });
    }

    const lead = await Lead.create({
      type,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      message: message?.trim() || "",
      source: source?.trim() || "website",
    });

    try {
      await sendTelegramNotification(lead);
    } catch (telegramError) {
      console.error("Telegram notification failed:", telegramError.message);
    }

    return res.status(201).json({
      success: true,
      message: "Заявка успешно отправлена",
      data: lead,
    });
  } catch (error) {
    console.error("Lead creation error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Ошибка сервера при отправке заявки",
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const leads = await Lead.find().sort({ createdAt: -1 });

    return res.json({
      success: true,
      data: leads,
    });
  } catch (error) {
    console.error("Lead fetch error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Ошибка сервера при получении заявок",
    });
  }
});

export default router;