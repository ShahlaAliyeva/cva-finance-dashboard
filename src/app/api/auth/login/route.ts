import { NextResponse } from "next/server";

const MOCK_USER = {
  email: "admin@example.com",
  password: "password123",
  name: "Admin User",
};

export async function POST(request: Request) {
  const body = await request.json();
  const email = String(body.email ?? "").trim();
  const password = String(body.password ?? "");

  if (!email || !password) {
    return NextResponse.json(
      { message: "Email and password are required." },
      { status: 400 }
    );
  }

  const isValid =
    email === MOCK_USER.email && password === MOCK_USER.password;

  if (!isValid) {
    return NextResponse.json(
      { message: "Invalid email or password." },
      { status: 401 }
    );
  }

  return NextResponse.json({
    token: "mock-jwt-token",
    user: {
      name: MOCK_USER.name,
      email: MOCK_USER.email,
    },
  });
}
