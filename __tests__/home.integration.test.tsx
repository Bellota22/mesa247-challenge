//__tests__/home.integration.test.tsx
import React from "react";
import { render, fireEvent, screen, act } from "@testing-library/react-native";

// ✅ Mock de useTheme con el shape real
jest.mock("../src/components/useTheme", () => ({
  useTheme: () => ({
    scheme: "light",
    isDark: false,
    toggleScheme: jest.fn(),
    setScheme: jest.fn(),
    colors: {
      bg: "#F7F7F8",
      card: "#FFFFFF",
      text: "#0F172A",
      muted: "#64748B",
      border: "#E2E8F0",
      primary: "#F97316",
      primaryText: "#FFFFFF",
      success: "#16A34A",
      warning: "#F59E0B",
      danger: "#EF4444",
      overlay: "rgba(15, 23, 42, 0.40)",
    },
    radius: { sm: 10, md: 14, lg: 18, xl: 24 },
  }),
}));

// ✅ Mock debounce: devuelve el valor inmediato
jest.mock("../src/hooks/useDebounceValue", () => ({
  useDebouncedValue: (v: string) => v,
}));

// ✅ Mock online status
jest.mock("../src/hooks/useOnlineStatus", () => ({
  useOnlineStatus: () => ({ isOnline: true }),
}));

// ✅ (Importante) Stub de FiltersBar para evitar updates internos fuera de act
jest.mock("../src/features/restaurants/components/FiltersBar", () => {
  const React = require("react");
  const { View } = require("react-native");
  return {
    FiltersBar: () => React.createElement(View, { testID: "filters-bar" }),
  };
});

// (Opcional) si tu SearchBar hace cosas extrañas, normalmente no hace falta.
// Lo dejamos real porque queremos usar el TextInput con testID="search-input".

const mockUseRestaurantsInfiniteQuery = jest.fn();
const mockUseToggleFavoriteMutation = jest.fn();

jest.mock("../src/features/restaurants/queries", () => ({
  useRestaurantsInfiniteQuery: (params: any) =>
    mockUseRestaurantsInfiniteQuery(params),

  useToggleFavoriteMutation: () => mockUseToggleFavoriteMutation(),

  // stubs defensivos
  useRestaurantQuery: () => ({
    data: undefined,
    isLoading: false,
    isError: false,
    error: null,
    refetch: jest.fn(),
  }),
  useFavoriteRestaurantsQuery: () => ({
    data: { items: [] },
    isLoading: false,
    isError: false,
    error: null,
    refetch: jest.fn(),
  }),
}));

import HomeScreen from "../app/(tabs)/index";

// ✅ helper: deja que React procese microtasks pendientes
const flushMicrotasksQueue = () => new Promise((r) => setImmediate(r));

describe("HomeScreen (integration)", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  test("shows skeleton then renders items and triggers search", async () => {
    // ✅ mutation hook debe devolver un objeto con mutate (RestaurantCard lo llama)
    mockUseToggleFavoriteMutation.mockReturnValue({
      mutate: jest.fn(),
      isPending: false,
    });

    const loading = {
      data: undefined,
      isLoading: true,
      isError: false,
      error: null,
      refetch: jest.fn(),
      fetchNextPage: jest.fn(),
      hasNextPage: false,
      isFetchingNextPage: false,
      isRefetching: false,
    };

    const loaded = {
      data: {
        pages: [
          {
            items: [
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
                imageUrl: "https://picsum.photos/seed/r1/800/600",
                isFavorite: false,
              },
            ],
            page: 1,
            pageSize: 10,
            total: 1,
            nextPage: null,
            updatedAt: new Date().toISOString(),
          },
        ],
      },
      isLoading: false,
      isError: false,
      error: null,
      refetch: jest.fn(),
      fetchNextPage: jest.fn(),
      hasNextPage: false,
      isFetchingNextPage: false,
      isRefetching: false,
    };

    // Default para TODAS las llamadas (incluye re-render por typing)
    mockUseRestaurantsInfiniteQuery.mockReturnValue(loaded);
    // Solo la primera llamada será "loading"
    mockUseRestaurantsInfiniteQuery.mockReturnValueOnce(loading);

    const r = render(<HomeScreen />);

    expect(screen.getAllByTestId("skeleton-card").length).toBeGreaterThan(0);

    // re-render para usar "loaded"
    r.rerender(<HomeScreen />);
    expect(screen.getByText("Centralito")).toBeTruthy();

    const input = screen.getByTestId("search-input");

    await act(async () => {
      fireEvent.changeText(input, "mai");
      await flushMicrotasksQueue();
    });

    expect(mockUseRestaurantsInfiniteQuery).toHaveBeenLastCalledWith(
      expect.objectContaining({ q: "mai" })
    );
  });
});
