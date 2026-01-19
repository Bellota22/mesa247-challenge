//src/features/restaurants/restaurantImages.ts
import { getRestaurantRemoteUrlByFile } from "./restaurantImageUrls";

type ImageSourceLike = number | { uri: string };

const PLACEHOLDER = require("../../../assets/images/icon.png");

export function restaurantPlaceholder(): number {
  return PLACEHOLDER;
}

/**
 * Resolver robusto:
 * - Si viene imageUrl (domain) -> la usa
 * - Si no, intenta mapear por image (r1.jpg)
 * - Si no, placeholder local
 */
export function resolveRestaurantImage(
  imageFile?: string | null,
  imageUrl?: string | null
): ImageSourceLike {
  const url = (imageUrl ?? "").trim();
  if (url) return { uri: url };

  const byFile = getRestaurantRemoteUrlByFile(imageFile);
  if (byFile) return { uri: byFile };

  return PLACEHOLDER;
}
