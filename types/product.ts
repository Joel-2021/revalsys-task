export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
  specifications: Record<string, string>;
  featured?: boolean;
};

export type CartLine = {
  product: Product;
  quantity: number;
};
