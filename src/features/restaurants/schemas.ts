//src/features/restaurants/schemas.ts
import { z } from "zod";

export const CategorySchema = z.object({
  id: z.string(),
  name: z.string(),
});

export const RestaurantDtoSchema = z.object({
  id: z.string(),
  name: z.string(),
  categoryIds: z.array(z.string()),
  tags: z.array(z.string()).default([]),
  rating: z.number().min(0).max(5),
  reviewCount: z.number().int().min(0),
  priceRange: z.number().int().min(1).max(4),
  openNow: z.boolean(),
  distanceKm: z.number().min(0),

  image: z.string().optional(),                 // local
  imageUrl: z.string().url().optional(),        // ✅ remoto

  about: z.string().default(""),
  hours: z.string().default(""),
});

export const ReviewSchema = z.object({
  id: z.string(),
  restaurantId: z.string(),
  author: z.string(),
  rating: z.number().min(0).max(5),
  comment: z.string(),
  date: z.string(),
});

export const CategoriesSchema = z.array(CategorySchema);
export const RestaurantsSchema = z.array(RestaurantDtoSchema);
export const ReviewsSchema = z.array(ReviewSchema);

export type CategoryDto = z.infer<typeof CategorySchema>;
export type RestaurantDto = z.infer<typeof RestaurantDtoSchema>;
export type ReviewDto = z.infer<typeof ReviewSchema>;
