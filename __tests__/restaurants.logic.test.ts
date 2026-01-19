//__tests__/restaurants.logic.test.ts
import { __test__ } from "../src/features/restaurants/fakeApi";
import type { Restaurant } from "../src/features/restaurants/type";

describe("restaurants logic (unit)", () => {
  const base: Restaurant[] = [
    {
      id: "r1",
      name: "Centralito",
      categoryIds: ["c1"],
      tags: ["Top"],
      rating: 4.8,
      reviewCount: 1240,
      priceRange: 4,
      priceLabel: "$$$$",
      openNow: true,
      distanceKm: 3.2,
      image: "r1.jpg",
      imageUrl: undefined,
      isFavorite: true,
    },
    {
      id: "r2",
      name: "Maido-ish",
      categoryIds: ["c2"],
      tags: ["Sushi"],
      rating: 4.7,
      reviewCount: 980,
      priceRange: 4,
      priceLabel: "$$$$",
      openNow: false,
      distanceKm: 5.1,
      image: "r2.jpg",
      imageUrl: undefined,
      isFavorite: false,
    },
    {
      id: "r4",
      name: "Trattoria Roma",
      categoryIds: ["c3"],
      tags: ["Pasta"],
      rating: 4.4,
      reviewCount: 420,
      priceRange: 3,
      priceLabel: "$$$",
      openNow: true,
      distanceKm: 1.7,
      image: "r4.jpg",
      imageUrl: undefined,
      isFavorite: false,
    },
  ];

  test("sortRestaurants: rating desc", () => {
    const sorted = __test__.sortRestaurants(base, "rating");
    expect(sorted.map((r) => r.id)).toEqual(["r1", "r2", "r4"]);
  });

  test("sortRestaurants: nearby asc", () => {
    const sorted = __test__.sortRestaurants(base, "nearby");
    expect(sorted.map((r) => r.id)).toEqual(["r4", "r1", "r2"]);
  });

  test("applyFilters: q + categoryId + openNow", () => {
    const out = __test__.applyFilters(base, {
      page: 1,
      q: "roma",
      categoryId: "c3",
      openNow: true,
      sort: "recommended",
    });

    expect(out).toHaveLength(1);
    expect(out[0].id).toBe("r4");
  });

  test("applyFilters: favoritesOnly", () => {
    const out = __test__.applyFilters(base, {
      page: 1,
      favoritesOnly: true,
      sort: "recommended",
    });

    expect(out.map((r) => r.id)).toEqual(["r1"]);
  });
});
