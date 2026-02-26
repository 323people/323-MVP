import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  const supabase = await createClient();

  const { data: products, error } = await supabase
    .from("products")
    .select("*")
    .eq("is_active", true)
    .order("display_order", { ascending: true });

  if (error) {
    return NextResponse.json(
      { error: "상품 목록을 불러올 수 없습니다." },
      { status: 500 }
    );
  }

  return NextResponse.json({ products: products || [] });
}
