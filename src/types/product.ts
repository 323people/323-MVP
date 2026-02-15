export type ProductCategory = "프로그램" | "보충제" | "운동기구" | string;

export type ProductCardData = {
  id: string;
  name: string;
  description: string | null;
  price: number | null;
  imageUrl: string | null;
  category: string | null;
  tags: string[] | null;
};
