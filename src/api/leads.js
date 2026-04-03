export async function submitLead(data) {
  const response = await fetch(
    "https://smart-home-fire-guardian.onrender.com/api/leads",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Ошибка отправки");
  }

  return result;
}