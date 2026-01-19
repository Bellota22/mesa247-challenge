//__tests__/restaurantImages.unit.test.ts
import { resolveRestaurantImage } from "../src/features/restaurants/restaurantImages";

describe("restaurantImages (unit)", () => {
  test("returns explicit imageUrl if provided", () => {
    const src = resolveRestaurantImage("r1.jpg", "https://example.com/img.jpg");
    expect(src).toEqual({ uri: "https://example.com/img.jpg" });
  });

  test("returns mapped remote url when image file is known", () => {
    const src = resolveRestaurantImage("r1.jpg", undefined);
    // debe ser un objeto uri (no placeholder number)
    expect(typeof src).toBe("object");
    expect((src as any).uri).toContain("images.unsplash.com");
  });

  test("returns placeholder when no match", () => {
    const src = resolveRestaurantImage("does-not-exist.jpg", undefined);
    // placeholder es require(...) => number
    expect(typeof src).toBe("number");
  });
});
