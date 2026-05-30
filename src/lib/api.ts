import type { HealthResponse } from "@/app/api/health/route";

function getBaseUrl() {
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }

  const port = process.env.PORT ?? "3000";
  return `http://localhost:${port}`;
}

export async function fetchHealth(): Promise<HealthResponse> {
  const response = await fetch(`${getBaseUrl()}/api/health`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("No se pudo contactar con la API de salud.");
  }

  return response.json() as Promise<HealthResponse>;
}
