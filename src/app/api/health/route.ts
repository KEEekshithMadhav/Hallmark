import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(
    {
      ok: true,
      service: "hallmark-altus-nexhouz",
      rera: "P02400008439",
    },
    { status: 200 }
  );
}
