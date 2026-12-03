import { pilotError, pilotJson } from "@/lib/directory-pilot/http";
import { submitPilot } from "@/lib/directory-pilot/submission";

export async function POST(request: Request) {
  try {
    await submitPilot(await pilotJson(request));
    return Response.json({ received: true }, { status: 201 });
  } catch (error) {
    return pilotError(error);
  }
}
