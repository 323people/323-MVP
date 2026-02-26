import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import ProductCard from "@/components/product/ProductCard";

export const metadata: Metadata = {
  title: "프로그램",
  description: "이지은 코치의 프로그램과 추천 상품을 확인해 보세요.",
};

export default async function ProductsPage() {
  const supabase = await createClient();

  const { data: products } = await supabase
    .from("products")
    .select("*")
    .eq("is_active", true)
    .order("display_order", { ascending: true });

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <div className="text-center">
        <h1 className="text-2xl font-bold">프로그램 & 상품</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          이지은 코치가 직접 설계한 프로그램과 추천 상품입니다
        </p>
      </div>

      {products && products.length > 0 ? (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              name={product.name}
              description={product.description}
              price={product.price}
              category={product.category}
              purchaseUrl={product.purchase_url}
              tags={product.tags as string[]}
            />
          ))}
        </div>
      ) : (
        <div className="mt-16 text-center">
          <p className="text-muted-foreground">
            등록된 상품이 없습니다.
          </p>
        </div>
      )}
    </div>
  );
}
