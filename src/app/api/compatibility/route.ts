
import { NextRequest, NextResponse } from "next/server";

const API_BASE =
  "https://jagannatha-hora-359167915530.europe-west1.run.app";

type PartnerInput = {
  name: string;
  birthDateAD: string;
  birthTime: string;
  birthPlace: string;
  country: string;
  matchingRole: "boy" | "girl" | "";
};

async function getLocation(place: string, country: string) {
  const query = `${place}, ${country}`;

  const response = await fetch(
    `${API_BASE}/location/search?query=${encodeURIComponent(query)}`,
    { cache: "no-store" }
  );

  if (!response.ok) {
    throw new Error(
      `Could not find the birthplace "${query}". Please check the spelling and try a nearby city.`
    );
  }

  const data = await response.json();

  const latitude = Number(data.latitude);
  const longitude = Number(data.longitude);
  const timezone = Number(data.timezone);

  if (
    !Number.isFinite(latitude) ||
    !Number.isFinite(longitude) ||
    !Number.isFinite(timezone)
  ) {
    throw new Error(`Location coordinates were unavailable for ${query}.`);
  }

  return { latitude, longitude, timezone };
}

function validatePartner(partner: PartnerInput, label: string) {
  if (
    !partner?.birthDateAD ||
    !partner?.birthTime ||
    !partner?.birthPlace ||
    !partner?.country
  ) {
    throw new Error(`${label}: complete all birth details first.`);
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(partner.birthDateAD)) {
    throw new Error(`${label}: invalid Gregorian birth date.`);
  }

  if (!/^\d{2}:\d{2}$/.test(partner.birthTime)) {
    throw new Error(`${label}: invalid birth time.`);
  }

  const [year, month, day] = partner.birthDateAD.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));

  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    throw new Error(`${label}: invalid birth date.`);
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (body.mode !== "marriage") {
      return NextResponse.json(
        {
          error:
            "The live calculation is currently connected for marriage matching only.",
        },
        { status: 400 }
      );
    }

    const partnerA = body.partnerA as PartnerInput;
    const partnerB = body.partnerB as PartnerInput;

    validatePartner(partnerA, "Person A");
    validatePartner(partnerB, "Person B");

    if (
      !["boy", "girl"].includes(partnerA.matchingRole) ||
      !["boy", "girl"].includes(partnerB.matchingRole) ||
      partnerA.matchingRole === partnerB.matchingRole
    ) {
      return NextResponse.json(
        { error: "Select one Boy / Groom and one Girl / Bride." },
        { status: 400 }
      );
    }

    const [locationA, locationB] = await Promise.all([
      getLocation(partnerA.birthPlace, partnerA.country),
      getLocation(partnerB.birthPlace, partnerB.country),
    ]);

    function makeBirthDetails(
      partner: PartnerInput,
      location: {
        latitude: number;
        longitude: number;
        timezone: number;
      }
    ) {
      return {
        date: partner.birthDateAD,
        time: `${partner.birthTime}:00`,
        latitude: location.latitude,
        longitude: location.longitude,
        timezone: location.timezone,
      };
    }

    const boy =
      partnerA.matchingRole === "boy"
        ? { partner: partnerA, location: locationA }
        : { partner: partnerB, location: locationB };

    const girl =
      partnerA.matchingRole === "girl"
        ? { partner: partnerA, location: locationA }
        : { partner: partnerB, location: locationB };

    const calculationResponse = await fetch(
      `${API_BASE}/marriage-match`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          boy_birth_details: makeBirthDetails(
            boy.partner,
            boy.location
          ),
          girl_birth_details: makeBirthDetails(
            girl.partner,
            girl.location
          ),
        }),
        cache: "no-store",
      }
    );

    const result = await calculationResponse.json();

    if (!calculationResponse.ok) {
      return NextResponse.json(
        {
          error:
            result?.detail ||
            result?.error ||
            "The astrology calculation service could not complete the match.",
        },
        { status: calculationResponse.status }
      );
    }

    return NextResponse.json({
      success: true,
      personA: {
        name: partnerA.name,
        date: partnerA.birthDateAD,
        place: partnerA.birthPlace,
        role: partnerA.matchingRole,
      },
      personB: {
        name: partnerB.name,
        date: partnerB.birthDateAD,
        place: partnerB.birthPlace,
        role: partnerB.matchingRole,
      },
      result,
      provider: "Kundli Studio",
    });
  } catch (error) {
    console.error("Compatibility calculation error:", error);

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "An unexpected calculation error occurred.",
      },
      { status: 500 }
    );
  }
}
