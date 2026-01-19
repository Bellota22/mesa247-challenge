//src/features/restaurants/restaurantImageUrls.ts
export const RESTAURANT_IMAGE_URL_BY_ID: Record<string, string> = {
  r1: "https://images.unsplash.com/photo-1613274554329-70f997f5789f?auto=format&fit=crop&w=1200&q=60",
  r2: "https://images.unsplash.com/photo-1582450871972-ab5ca641643d?auto=format&fit=crop&w=1200&q=60",
  r3: "https://images.unsplash.com/photo-1667388968964-4aa652df0a9b?auto=format&fit=crop&w=1200&q=60",
  r4: "https://images.unsplash.com/photo-1692071097529-320eb2b32292?auto=format&fit=crop&w=1200&q=60",
  r5: "https://images.unsplash.com/photo-1453614512568-c4024d13c247?auto=format&fit=crop&w=1200&q=60",
  r6: "https://images.unsplash.com/photo-1565299715199-866c917206bb?auto=format&fit=crop&w=1200&q=60",
  r7: "https://images.unsplash.com/photo-1602881917760-7379db593981?auto=format&fit=crop&w=1200&q=60",
  r8: "https://images.unsplash.com/photo-1636425730695-febe95eda12e?auto=format&fit=crop&w=1200&q=60",
  r9: "https://images.unsplash.com/photo-1566843972142-a7fcb70de55a?auto=format&fit=crop&w=1200&q=60",
  r10: "https://images.unsplash.com/photo-1525193612562-0ec53b0e5d7c?auto=format&fit=crop&w=1200&q=60",
  r11: "https://images.unsplash.com/photo-1558030089-02acba3c214e?auto=format&fit=crop&w=1200&q=60",
  r12: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1200&q=60",
};

export const RESTAURANT_IMAGE_URL_BY_FILE: Record<string, string> = {
  "r1.jpg": RESTAURANT_IMAGE_URL_BY_ID.r1,
  "r2.jpg": RESTAURANT_IMAGE_URL_BY_ID.r2,
  "r3.jpg": RESTAURANT_IMAGE_URL_BY_ID.r3,
  "r4.jpg": RESTAURANT_IMAGE_URL_BY_ID.r4,
  "r5.jpg": RESTAURANT_IMAGE_URL_BY_ID.r5,
  "r6.jpg": RESTAURANT_IMAGE_URL_BY_ID.r6,
  "r7.jpg": RESTAURANT_IMAGE_URL_BY_ID.r7,
  "r8.jpg": RESTAURANT_IMAGE_URL_BY_ID.r8,
  "r9.jpg": RESTAURANT_IMAGE_URL_BY_ID.r9,
  "r10.jpg": RESTAURANT_IMAGE_URL_BY_ID.r10,
  "r11.jpg": RESTAURANT_IMAGE_URL_BY_ID.r11,
  "r12.jpg": RESTAURANT_IMAGE_URL_BY_ID.r12,
};

export function getRestaurantRemoteUrlById(id?: string | null) {
  if (!id) return undefined;
  return RESTAURANT_IMAGE_URL_BY_ID[id];
}

export function getRestaurantRemoteUrlByFile(file?: string | null) {
  if (!file) return undefined;
  return RESTAURANT_IMAGE_URL_BY_FILE[file];
}
