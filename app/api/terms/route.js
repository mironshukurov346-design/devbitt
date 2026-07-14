import { NextResponse } from "next/server";
import { TERMS, TERM_CATEGORIES } from "@/data/terms";

// GET /api/terms
// Xuddi /api/lessons kabi — kelajakda tashqi manbaga ulash uchun integratsiya nuqtasi.
export async function GET() {
  return NextResponse.json({ terms: TERMS, categories: TERM_CATEGORIES });
}
