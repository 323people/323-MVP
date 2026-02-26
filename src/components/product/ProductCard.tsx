"use client";

import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";

interface ProductCardProps {
  name: string;
  description: string;
  price: number;
  category: string;
  purchaseUrl?: string | null;
  tags?: string[];
  compact?: boolean;
}

export default function ProductCard({
  name,
  description,
  price,
  category,
  purchaseUrl,
  tags,
  compact = false,
}: ProductCardProps) {
  return (
    <div className="flex flex-col rounded-2xl border bg-white p-5 transition-shadow hover:shadow-md">
      {/* Category Badge */}
      <span className="mb-2 w-fit rounded-full bg-primary/10 px-2.5 py-0.5 text-[10px] font-semibold text-primary">
        {category}
      </span>

      <h3 className="font-bold">{name}</h3>

      {!compact && (
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground line-clamp-3">
          {description}
        </p>
      )}

      {/* Tags */}
      {!compact && tags && tags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1">
          {tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-muted px-2 py-0.5 text-[10px] text-muted-foreground"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      <div className="mt-auto pt-4">
        <div className="flex items-center justify-between">
          <p className="text-lg font-bold text-primary">
            {price === 0 ? "무료" : formatPrice(price)}
          </p>
          {purchaseUrl && (
            <Button asChild size="sm" className="gap-1 rounded-full text-xs">
              <a href={purchaseUrl} target="_blank" rel="noopener noreferrer">
                자세히 보기
                <ExternalLink className="h-3 w-3" />
              </a>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
