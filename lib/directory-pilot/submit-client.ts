export async function sendPilotForm(path: string, payload: object, method = "POST") {
  const response = await fetch(path, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || "The form couldn’t be saved. Please try again.");
  return result;
}
