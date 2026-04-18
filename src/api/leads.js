const API_URL = process.env.REACT_APP_API_URL;

export async function submitLead(data) {
  const response = await fetch(`${API_URL}/api/leads`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Ошибка отправки");
  }

  return result;
}