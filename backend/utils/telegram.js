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

  const message = [
    "📩 *Новая заявка с сайта*",
    "",
    `*Тип:* ${typeMap[lead.type] || lead.type}`,
    `*Имя:* ${lead.name}`,
    `*Email:* ${lead.email}`,
    `*Телефон:* ${lead.phone}`,
    `*Источник:* ${lead.source || "website"}`,
    `*Время:* ${new Date().toLocaleString("ru-RU")}`,
  ].join("\n");

  const url = `https://api.telegram.org/bot${token}/sendMessage`;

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
}