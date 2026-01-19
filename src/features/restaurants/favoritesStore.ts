//src/features/restaurants/favoritesStore.ts
import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY = "mesa247:favorites:v1";

let loaded = false;
let favorites = new Set<string>();

async function ensureLoaded() {
  if (loaded) return;
  const raw = await AsyncStorage.getItem(KEY);
  if (raw) {
    try {
      const ids = JSON.parse(raw) as string[];
      favorites = new Set(ids);
    } catch {
      favorites = new Set();
    }
  }
  loaded = true;
}

async function persist() {
  await AsyncStorage.setItem(KEY, JSON.stringify(Array.from(favorites)));
}

export async function isFavorite(id: string) {
  await ensureLoaded();
  return favorites.has(id);
}

export async function getFavoritesSet() {
  await ensureLoaded();
  return new Set(favorites);
}

export async function toggleFavorite(id: string) {
  await ensureLoaded();
  if (favorites.has(id)) favorites.delete(id);
  else favorites.add(id);
  await persist();
  return favorites.has(id);
}
