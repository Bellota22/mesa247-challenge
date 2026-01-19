//src/features/restaurants/type.ts
export type SortKey = "recommended" | "rating" | "nearby";

export type Category = {
  id: string;
  name: string;
};

export type Restaurant = {
  id: string;
  name: string;
  categoryIds: string[];
  tags: string[];
  rating: number;
  reviewCount: number;
  priceRange: number;
  priceLabel: string;
  openNow: boolean;
  distanceKm: number;

  image?: string;     // local file name (opcional)
  imageUrl?: string;  // ✅ url remota (opcional)
  isFavorite: boolean;
};

export type Review = {
  id: string;
  restaurantId: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
};

export type RestaurantDetail = Restaurant & {
  about: string;
  hours: string;
  categories: Category[];
  reviews: Review[];
};

export type PaginatedResult<T> = {
  items: T[];
  page: number;
  pageSize: number;
  total: number;
  nextPage: number | null;
  updatedAt: string;
};

export type ListRestaurantsParams = {
  page: number;
  pageSize?: number;
  q?: string;
  categoryId?: string;
  priceRange?: number;
  openNow?: boolean;
  sort?: SortKey;
  favoritesOnly?: boolean;
};
