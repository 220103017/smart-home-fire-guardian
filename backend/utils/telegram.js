export async function sendTelegramNotification(lead) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    console.warn("Telegram credentials are not set");
    return;
  }

  const typeMap = {
    consultation: "Консультация",
    request: "Заявка",
    contact: "Контактная форма",
  };

  // 🇰🇿 ВРЕМЯ АСТАНЫ
  const now = new Date();

  const date = now.toLocaleDateString("ru-RU", {
    timeZone: "Asia/Almaty",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  const time = now.toLocaleTimeString("ru-RU", {
    timeZone: "Asia/Almaty",
    hour: "2-digit",
    minute: "2-digit",
  });

  // 👉 безопасно обрабатываем пустые значения
  const safe = (val) => (val ? val : "—");

  const message = [
    "🔥 *Новая заявка с сайта*",
    "",
    `📌 *Тип:* ${typeMap[lead.type] || safe(lead.type)}`,
    `👤 *Имя:* ${safe(lead.name)}`,
    `📧 *Email:* ${safe(lead.email)}`,
    `📞 *Телефон:* ${safe(lead.phone)}`,
    `🌐 *Источник:* ${safe(lead.source || "website")}`,
    "",
    `📅 ${date}`,
    `🕒 ${time}`,
  ].join("\n");

  const url = `https://api.telegram.org/bot${token}/sendMessage`;

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
        parse_mode: "Markdown",
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Telegram error: ${errorText}`);
    }
  } catch (error) {
    console.error("❌ Telegram send error:", error.message);
  }
}