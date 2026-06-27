import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST(req: NextRequest) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  const { searchParams } = new URL(req.url);
  const businessId = searchParams.get("businessId");

  const body = await req.json();

  const res = await fetch(
    `${process.env.API_URL}/business/${businessId}/channels`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token ?? ""}`,
      },
      body: JSON.stringify(body),
    },
  );

  const data = await res.json();

  return NextResponse.json(data, {
    status: res.status,
  });
}

export async function GET(req: NextRequest) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  const { searchParams } = new URL(req.url);

  const businessId = searchParams.get("businessId");

  if (!businessId) {
    return NextResponse.json(
      { message: "businessId is required" },
      { status: 400 },
    );
  }

  const res = await fetch(
    `${process.env.API_URL}/business/${businessId}/channels`,
    {
      headers: {
        Authorization: `Bearer ${token ?? ""}`,
      },
      cache: "no-store",
    },
  );

  const data = await res.json();

  return NextResponse.json(data, {
    status: res.status,
  });
}
