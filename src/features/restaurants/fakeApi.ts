//src/features/restaurants/fakeApi.ts
import NetInfo from "@react-native-community/netinfo";

import categoriesRaw from "../../../assets/data/categories.json";
import restaurantsRaw from "../../../assets/data/restaurants.json";
import reviewsRaw from "../../../assets/data/reviews.json";

import { CategoriesSchema, RestaurantsSchema, ReviewsSchema } from "./schemas";
import {
  getFavoritesSet,
  toggleFavorite as toggleFavStore,
} from "./favoritesStore";
import {
  ListRestaurantsParams,
  PaginatedResult,
  Restaurant,
  RestaurantDetail,
  SortKey,
} from "./type";
import { getRestaurantRemoteUrlById } from "./restaurantImageUrls";

const categories = CategoriesSchema.parse(categoriesRaw);
const restaurantsDtoBase = RestaurantsSchema.parse(restaurantsRaw);
const reviews = ReviewsSchema.parse(reviewsRaw);

// ✅ Inyecta imageUrl en runtime (sin tocar JSON)
const restaurantsDto = restaurantsDtoBase.map((r) => ({
  ...r,
  imageUrl: getRestaurantRemoteUrlById(r.id) ?? r.imageUrl,
}));

const DEFAULT_PAGE_SIZE = 10;

export class OfflineError extends Error {
  constructor(message = "Sin conexión") {
    super(message);
    this.name = "OfflineError";
  }
}

function priceLabel(range: number) {
  return "$".repeat(Math.max(1, Math.min(4, range)));
}

function normalize(s: string) {
  return s.trim().toLowerCase();
}

function sortRestaurants(items: Restaurant[], sort: SortKey | undefined) {
  const key = sort ?? "recommended";

  if (key === "rating") {
    return [...items].sort(
      (a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount
    );
  }
  if (key === "nearby") {
    return [...items].sort((a, b) => a.distanceKm - b.distanceKm);
  }
  // "recommended" (score simple, determinístico)
  return [...items].sort((a, b) => {
    const scoreA =
      a.rating * 2 + Math.log10(a.reviewCount + 1) - a.priceRange * 0.1;
    const scoreB =
      b.rating * 2 + Math.log10(b.reviewCount + 1) - b.priceRange * 0.1;
    return scoreB - scoreA;
  });
}

function applyFilters(all: Restaurant[], params: ListRestaurantsParams) {
  let out = all;

  if (params.favoritesOnly) {
    out = out.filter((r) => r.isFavorite);
  }

  if (params.q) {
    const q = normalize(params.q);
    out = out.filter((r) => normalize(r.name).includes(q));
  }

  if (params.categoryId) {
    out = out.filter((r) => r.categoryIds.includes(params.categoryId!));
  }

  if (params.priceRange) {
    out = out.filter((r) => r.priceRange === params.priceRange);
  }

  if (params.openNow) {
    out = out.filter((r) => r.openNow === true);
  }

  out = sortRestaurants(out, params.sort);

  return out;
}

async function simulateNetwork() {
  const state = await NetInfo.fetch();
  const isOnline =
    Boolean(state.isConnected) && Boolean(state.isInternetReachable ?? true);
  if (!isOnline) throw new OfflineError("Sin conexión a internet");

  const delay = 200 + Math.floor(Math.random() * 600); // 200..800ms
  await new Promise((r) => setTimeout(r, delay));

  // 12% error rate
  if (Math.random() < 0.12) {
    throw new Error("Error temporal (simulado). Intenta otra vez.");
  }
}

function mapDtoToRestaurant(
  dto: (typeof restaurantsDto)[number],
  favorites: Set<string>
): Restaurant {
  return {
    id: dto.id,
    name: dto.name,
    categoryIds: dto.categoryIds,
    tags: dto.tags ?? [],
    rating: dto.rating,
    reviewCount: dto.reviewCount,
    priceRange: dto.priceRange,
    priceLabel: priceLabel(dto.priceRange),
    openNow: dto.openNow,
    distanceKm: dto.distanceKm,

    image: dto.image,
    imageUrl: dto.imageUrl, // ✅ ahora SIEMPRE existirá si está en el map por id

    isFavorite: favorites.has(dto.id),
  };
}

export async function listRestaurants(
  params: ListRestaurantsParams
): Promise<PaginatedResult<Restaurant>> {
  await simulateNetwork();

  const favorites = await getFavoritesSet();
  const all = restaurantsDto.map((dto) => mapDtoToRestaurant(dto, favorites));

  const pageSize = params.pageSize ?? DEFAULT_PAGE_SIZE;
  const filtered = applyFilters(all, params);

  const total = filtered.length;
  const start = (params.page - 1) * pageSize;
  const end = start + pageSize;

  const items = filtered.slice(start, end);
  const nextPage = end < total ? params.page + 1 : null;

  return {
    items,
    page: params.page,
    pageSize,
    total,
    nextPage,
    updatedAt: new Date().toISOString(),
  };
}

export async function getRestaurant(id: string): Promise<RestaurantDetail> {
  await simulateNetwork();

  const favorites = await getFavoritesSet();
  const dto = restaurantsDto.find((r) => r.id === id);
  if (!dto) throw new Error("Restaurante no encontrado");

  const base = mapDtoToRestaurant(dto, favorites);

  const cats = categories.filter((c) => base.categoryIds.includes(c.id));
  const rev = reviews.filter((r) => r.restaurantId === id).slice(0, 6);

  return {
    ...base,
    about:
      dto.about ||
      "Cocina contemporánea con ingredientes de temporada. Ideal para una salida rápida o una cena especial.",
    hours: dto.hours || "Lun–Dom: 12:00–22:30",
    categories: cats,
    reviews: rev,
  };
}

export async function toggleFavorite(
  id: string
): Promise<{ id: string; isFavorite: boolean }> {
  await simulateNetwork();

  const isFavorite = await toggleFavStore(id);
  return { id, isFavorite };
}

export async function listCategories() {
  return categories;
}


export const __test__ = {
  applyFilters,
  sortRestaurants,
};