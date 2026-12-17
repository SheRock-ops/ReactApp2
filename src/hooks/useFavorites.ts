"use client";

import { useEffect, useState } from "react";

export interface FavoriteAttraction {
  id: string | number;
  name: string;
  borough: string;
  description: string;
  image: string;
}

const STORAGE_KEY = "nyc-unbound-favorites";
const UPDATE_EVENT = "nyc-favorites-updated";

function readFavorites(): FavoriteAttraction[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const data = saved ? JSON.parse(saved) : [];

    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export default function useFavorites() {
  const [favorites, setFavorites] = useState<
    FavoriteAttraction[]
  >([]);

  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    function syncFavorites() {
      setFavorites(readFavorites());
      setIsLoaded(true);
    }

    syncFavorites();

    window.addEventListener("storage", syncFavorites);
    window.addEventListener(UPDATE_EVENT, syncFavorites);

    return () => {
      window.removeEventListener("storage", syncFavorites);
      window.removeEventListener(UPDATE_EVENT, syncFavorites);
    };
  }, []);

  function saveFavorites(items: FavoriteAttraction[]) {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(items)
    );

    setFavorites(items);

    window.dispatchEvent(new Event(UPDATE_EVENT));
  }

  function addFavorite(attraction: FavoriteAttraction) {
    const current = readFavorites();

    const exists = current.some(
      (item) => item.id === attraction.id
    );

    if (!exists) {
      saveFavorites([...current, attraction]);
    }
  }

  function removeFavorite(id: string | number) {
    saveFavorites(
      readFavorites().filter((item) => item.id !== id)
    );
  }

  function isFavorite(id: string | number) {
    return favorites.some((item) => item.id === id);
  }

  function toggleFavorite(attraction: FavoriteAttraction) {
    const current = readFavorites();

    if (current.some((item) => item.id === attraction.id)) {
      removeFavorite(attraction.id);
    } else {
      addFavorite(attraction);
    }
  }

  function clearFavorites() {
    saveFavorites([]);
  }

  return {
    favorites,
    isLoaded,
    totalFavorites: favorites.length,
    addFavorite,
    removeFavorite,
    toggleFavorite,
    isFavorite,
    clearFavorites,
  };
}