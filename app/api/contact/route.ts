import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  phone?: string;
  goal?: string;
}

const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    if (!body.name || body.name.trim().length < 2) {
      return NextResponse.json(
        { message: "Nieprawidłowe imię i nazwisko." },
        { status: 400 },
      );
    }

    if (!body.email || !isEmail(body.email)) {
      return NextResponse.json(
        { message: "Nieprawidłowy adres e-mail." },
        { status: 400 },
      );
    }

    if (!body.phone || body.phone.trim().length < 7) {
      return NextResponse.json(
        { message: "Nieprawidłowy numer telefonu." },
        { status: 400 },
      );
    }

    if (!body.goal || body.goal.trim().length < 10) {
      return NextResponse.json(
        { message: "Opis celu jest zbyt krótki." },
        { status: 400 },
      );
    }

    await new Promise((resolve) => setTimeout(resolve, 500));

    return NextResponse.json(
      {
        message: "Formularz został przyjęty.",
        receivedAt: new Date().toISOString(),
      },
      { status: 200 },
    );
  } catch {
    return NextResponse.json(
      {
        message: "Wystąpił błąd podczas przetwarzania formularza.",
      },
      { status: 500 },
    );
  }
}
