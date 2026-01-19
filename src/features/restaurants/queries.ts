//src/features/restaurants/queries.ts
import {
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import type { InfiniteData } from "@tanstack/react-query";

import * as api from "./fakeApi";
import {
  ListRestaurantsParams,
  PaginatedResult,
  Restaurant,
  RestaurantDetail,
} from "./type";
import { logger } from "../../services/logger";

export const qk = {
  restaurants: (params: Omit<ListRestaurantsParams, "page">) =>
    ["restaurants", params] as const,
  restaurant: (id: string) => ["restaurant", id] as const,
  favorites: () => ["favorites"] as const,
};

export function useRestaurantsInfiniteQuery(
  params: Omit<ListRestaurantsParams, "page">
) {
  return useInfiniteQuery({
    queryKey: qk.restaurants(params),
    initialPageParam: 1,
    queryFn: ({ pageParam }) =>
      api.listRestaurants({
        ...params,
        page: pageParam,
      }),
    getNextPageParam: (lastPage) => lastPage.nextPage ?? undefined,
  });
}

export function useRestaurantQuery(id: string) {
  return useQuery({
    queryKey: qk.restaurant(id),
    queryFn: () => api.getRestaurant(id),
    enabled: Boolean(id),
  });
}

export function useFavoriteRestaurantsQuery() {
  // listado simple (no infinite) para favoritos
  return useQuery({
    queryKey: qk.favorites(),
    queryFn: () =>
      api.listRestaurants({
        page: 1,
        pageSize: 200,
        favoritesOnly: true,
        sort: "recommended",
      }),
  });
}

function patchRestaurantsInfinite(
  data: InfiniteData<PaginatedResult<Restaurant>> | undefined,
  id: string,
  nextFav: boolean
) {
  if (!data) return data;
  return {
    ...data,
    pages: data.pages.map((p) => ({
      ...p,
      items: p.items.map((it) =>
        it.id === id ? { ...it, isFavorite: nextFav } : it
      ),
    })),
  };
}

export function useToggleFavoriteMutation() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: ({ id }: { id: string }) => api.toggleFavorite(id),

    onMutate: async ({ id }) => {
      // Cancel queries para evitar race
      await qc.cancelQueries({ queryKey: ["restaurants"] });
      await qc.cancelQueries({ queryKey: ["restaurant", id] });
      await qc.cancelQueries({ queryKey: qk.favorites() });

      // Snapshots
      const restaurantsSnapshots = qc.getQueriesData<
        InfiniteData<PaginatedResult<Restaurant>>
      >({
        queryKey: ["restaurants"],
      });
      const restaurantSnapshot = qc.getQueryData<RestaurantDetail>(
        qk.restaurant(id)
      );
      const favoritesSnapshot = qc.getQueryData<PaginatedResult<Restaurant>>(
        qk.favorites()
      );

      const currentFav =
        restaurantSnapshot?.isFavorite ??
        restaurantsSnapshots
          .flatMap(([, d]) => d?.pages.flatMap((p) => p.items) ?? [])
          .find((r) => r.id === id)?.isFavorite ??
        false;

      const nextFav = !currentFav;

      // Optimistic update: todas las listas (todas las variaciones de params)
      for (const [key, data] of restaurantsSnapshots) {
        qc.setQueryData(key, patchRestaurantsInfinite(data, id, nextFav));
      }

      // Optimistic update: detalle
      if (restaurantSnapshot) {
        qc.setQueryData(qk.restaurant(id), {
          ...restaurantSnapshot,
          isFavorite: nextFav,
        });
      }

      // Optimistic update: favoritos list
      if (favoritesSnapshot) {
        // si nextFav = true, lo agregará al refetch; por ahora lo mantenemos simple invalidando
        // pero igual podemos setear un parche mínimo:
        if (!nextFav) {
          qc.setQueryData(qk.favorites(), {
            ...favoritesSnapshot,
            items: favoritesSnapshot.items.filter((r) => r.id !== id),
            total: Math.max(0, favoritesSnapshot.total - 1),
          });
        }
      }

      return { restaurantsSnapshots, restaurantSnapshot, favoritesSnapshot };
    },

    onError: (err, vars, ctx) => {
      logger.captureException(err, { where: "toggleFavorite", id: vars.id });

      // Rollback
      if (ctx?.restaurantsSnapshots) {
        for (const [key, data] of ctx.restaurantsSnapshots) {
          qc.setQueryData(key, data);
        }
      }
      if (ctx?.restaurantSnapshot) {
        qc.setQueryData(qk.restaurant(vars.id), ctx.restaurantSnapshot);
      }
      if (ctx?.favoritesSnapshot) {
        qc.setQueryData(qk.favorites(), ctx.favoritesSnapshot);
      }
    },

    onSettled: async (_data, _err, vars) => {
      // Re-sync
      await qc.invalidateQueries({ queryKey: ["restaurants"] });
      await qc.invalidateQueries({ queryKey: ["restaurant", vars.id] });
      await qc.invalidateQueries({ queryKey: qk.favorites() });
    },
  });
}
