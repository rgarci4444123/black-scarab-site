import { PilotInputError } from "./validation";

export async function pilotJson(request: Request, limit = 4_320_000) {
  if (!request.headers.get("content-type")?.startsWith("application/json") || !request.body) {
    throw new PilotInputError("Send the form as JSON.");
  }
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (origin && origin !== `https://${host}` && origin !== `http://${host}`) {
    throw new PilotInputError("Reload the form on Black Scarab and try again.");
  }

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let bytes = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    bytes += value.byteLength;
    if (bytes > limit) {
      await reader.cancel();
      throw new PilotInputError("This submission is too large. Try a smaller photo or resume.");
    }
    chunks.push(value);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8")) as unknown;
  } catch {
    throw new PilotInputError("Reload the form and try again.");
  }
}

export function pilotError(error: unknown) {
  if (error instanceof PilotInputError) return Response.json({ error: error.message }, { status: 400 });
  console.error("Directory pilot request failed.", error);
  return Response.json({ error: "The form couldn’t be saved. Please try again." }, { status: 503 });
}
