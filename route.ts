import { NextResponse } from "next/server";

export const revalidate = 300;
const currencies = ["AED", "INR", "USD", "EUR", "GBP"];

export async function GET() {
  try {
    // Open, no-key reference feed. Values are indicative mid-market rates, not executable quotes.
    const response = await fetch("https://open.er-api.com/v6/latest/AED", {
      next: { revalidate: 300 },
      headers: { "Accept": "application/json" },
    });
    if (!response.ok) throw new Error("Rate provider returned an error");
    const payload = await response.json();
    if (payload.result !== "success" || !payload.rates) throw new Error("Invalid rate response");

    const rates: Record<string, number> = {};
    for (const currency of currencies) {
      const value = payload.rates[currency];
      if (typeof value === "number" && Number.isFinite(value)) rates[currency] = value;
    }
    return NextResponse.json({
      base: "AED",
      rates,
      updatedAt: payload.time_last_update_utc ?? new Date().toISOString(),
      source: "Open ER API",
      indicative: true,
    }, { headers: { "Cache-Control": "s-maxage=300, stale-while-revalidate=600" } });
  } catch {
    return NextResponse.json(
      { error: "Live rates are temporarily unavailable. Please try again shortly." },
      { status: 503 }
    );
  }
}
