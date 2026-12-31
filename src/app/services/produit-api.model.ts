export interface ProduitApi {
  id: number;
  title: string;
  price: number;
  category: string;
  thumbnail: string;
  rating: number;
}

export interface ReponseApi {
  products: ProduitApi[];
  total: number;
  skip: number;
  limit: number;
}
