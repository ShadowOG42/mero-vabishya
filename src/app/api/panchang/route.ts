
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  // Read request-specific parameters outside try/catch.
  // This is compatible with Next.js 16 Cache Components.
  const params = request.nextUrl.searchParams;

  const date = params.get("date");
  const lat = Number(params.get("lat"));
  const lon = Number(params.get("lon"));
  const lang = params.get("lang") || "en";

  try {
    // Validate date format
    if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return NextResponse.json(
        { error: "Please provide a valid date (YYYY-MM-DD)." },
        { status: 400 }
      );
    }

    // Validate actual calendar date
    const parsedDate = new Date(`${date}T00:00:00Z`);

    if (
      Number.isNaN(parsedDate.getTime()) ||
      parsedDate.toISOString().slice(0, 10) !== date
    ) {
      return NextResponse.json(
        { error: "Invalid calendar date." },
        { status: 400 }
      );
    }

    // Validate geographical coordinates
    if (
      !Number.isFinite(lat) ||
      !Number.isFinite(lon) ||
      lat < -90 ||
      lat > 90 ||
      lon < -180 ||
      lon > 180
    ) {
      return NextResponse.json(
        { error: "Invalid location coordinates." },
        { status: 400 }
      );
    }

    // Validate language
    if (!["en", "hi"].includes(lang)) {
      return NextResponse.json(
        { error: "Unsupported language." },
        { status: 400 }
      );
    }

    // Retrieve API key from environment variables
    const apiKey = process.env.ASTROLOGICS_API_KEY;

    if (!apiKey) {
      console.error("ASTROLOGICS_API_KEY is not configured.");

      return NextResponse.json(
        { error: "Panchang service configuration is missing." },
        { status: 500 }
      );
    }

    // Construct provider URL
    const apiUrl = new URL(
      "https://api.astrologics.in/v1/panchang"
    );

    apiUrl.searchParams.set("date", date);
    apiUrl.searchParams.set("lat", String(lat));
    apiUrl.searchParams.set("lon", String(lon));
    apiUrl.searchParams.set("lang", lang);

    // Request Panchang data
    const response = await fetch(apiUrl.toString(), {
      method: "GET",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        Accept: "application/json",
      },
      cache: "no-store",
      signal: AbortSignal.timeout(20000),
    });

    // Parse provider response
    const result = await response.json();

    // Handle provider errors
    if (!response.ok) {
      return NextResponse.json(
        {
          error:
            result?.error?.message ||
            result?.message ||
            `Panchang provider returned status ${response.status}.`,
        },
        { status: response.status }
      );
    }

    // Validate provider response
    if (!result?.data) {
      return NextResponse.json(
        {
          error: "The provider returned an unexpected response.",
        },
        { status: 502 }
      );
    }

    // Return Panchang data
    return NextResponse.json(result, {
      headers: {
        "Cache-Control": "no-store",
      },
    });

  } catch (error) {
    console.error("Panchang API error:", error);

    return NextResponse.json(
      {
        error: "Unable to connect to the Panchang service.",
      },
      { status: 500 }
    );
  }
}
