// app\api\drafts\route.ts

import { NextRequest, NextResponse } from "next/server";

import { api, ApiError } from "../api";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const search = searchParams.get("search") || "";

  const categoryId = searchParams.get("categoryId") || "";

  // СМОТРИ СЮДА В ТЕРМИНАЛЕ:

  console.log(">>> API ROUTE RECEIVED:", { search, categoryId });

  try {
    const { data } = await api.get("/notes", {
      params: {
        ...(search && { search }),

        ...(categoryId && { categoryId }),
      },
    });

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: "Ошибка сервера" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const body = await request.json();

  try {
    const { data } = await api.post("/notes", body);

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      {
        error:
          (error as ApiError).response?.data?.error ??
          (error as ApiError).message,
      },

      { status: (error as ApiError).status }
    );
  }
}
