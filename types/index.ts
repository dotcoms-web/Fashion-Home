export type Category = {
  id: string;
  name: string;
  slug: string;
  image_url?: string | null;
  created_at: string;
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  price: number | null;
  currency: string;
  category_id: string | null;
  images: string[];
  is_published: boolean;
  is_featured: boolean;
  created_at: string;
  updated_at: string;
  categories?: Category | null;
};
