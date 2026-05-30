import { NextResponse } from "next/server";

export type HealthResponse = {
  ok: boolean;
  service: string;
  timestamp: string;
};

export async function GET() {
  const body: HealthResponse = {
    ok: true,
    service: "vale",
    timestamp: new Date().toISOString(),
  };

  return NextResponse.json(body);
}
