import { NextResponse } from "next/server";
import { COURSE } from "@/data/lessons";

// GET /api/lessons
//
// Hozircha kurs kontenti data/lessons.js faylidan o'qiladi. Kelajakda bu yerni
// haqiqiy manba bilan almashtirish mumkin — masalan bazadan (Postgres/Supabase),
// headless CMS'dan (Sanity, Contentful) yoki tashqi API'dan fetch qilib.
// Frontend hech narsani bilmaydi — u faqat shu JSON shaklini kutadi.
export async function GET() {
  return NextResponse.json({ course: COURSE });
}
