export interface Product {
  id: number;
  image: string;
  name: string;
  price: number;
}

export interface ProductList {
  total: number;
  totalPages: number;
  currentPage: number;
  limit: number;
  products: Product[];
}
