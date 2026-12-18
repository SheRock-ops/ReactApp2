/* ========================================
   NYC UNBOUND — CUSTOM FAVORITES HOOK
   Manages saved attractions and persistence.
======================================== */

"use client";

import { useEffect, useState } from "react";

/* ========================================
   FAVORITE ATTRACTION INTERFACE
======================================== */

// Defines the structure of a saved attraction.
export interface FavoriteAttraction {
  id: string | number;
  name: string;
  borough: string;
  description: string;
  image: string;
}

/* ========================================
   STORAGE CONFIGURATION
======================================== */

// Identifies the favorites collection in localStorage.
const STORAGE_KEY = "nyc-unbound-favorites";

// Custom event used to synchronize favorites across components.
const UPDATE_EVENT = "nyc-favorites-updated";

/* ========================================
   READ SAVED FAVORITES
======================================== */

// Retrieves saved attractions and handles invalid storage data.
function readFavorites(): FavoriteAttraction[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const data = saved ? JSON.parse(saved) : [];

    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

/* ========================================
   CUSTOM REACT HOOK
======================================== */

export default function useFavorites() {

  // Stores the current collection of favorite attractions.
  const [favorites, setFavorites] = useState<
    FavoriteAttraction[]
  >([]);

  // Tracks whether browser storage has been initialized.
  const [isLoaded, setIsLoaded] = useState(false);

  /* ========================================
     INITIALIZATION AND SYNCHRONIZATION
  ======================================== */

  useEffect(() => {

    // Synchronizes React state with browser storage.
    function syncFavorites() {
      setFavorites(readFavorites());
      setIsLoaded(true);
    }

    // Load saved favorites when the component mounts.
    syncFavorites();

    // Listen for changes across browser tabs and components.
    window.addEventListener("storage", syncFavorites);
    window.addEventListener(UPDATE_EVENT, syncFavorites);

    // Remove event listeners when the component unmounts.
    return () => {
      window.removeEventListener("storage", syncFavorites);
      window.removeEventListener(UPDATE_EVENT, syncFavorites);
    };
  }, []);

  /* ========================================
     SAVE FAVORITES
  ======================================== */

  // Persists favorites and notifies other components.
  function saveFavorites(items: FavoriteAttraction[]) {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(items)
    );

    setFavorites(items);

    window.dispatchEvent(new Event(UPDATE_EVENT));
  }

  /* ========================================
     ADD FAVORITE
  ======================================== */

  // Adds an attraction while preventing duplicate entries.
  function addFavorite(attraction: FavoriteAttraction) {
    const current = readFavorites();

    const exists = current.some(
      (item) => item.id === attraction.id
    );

    if (!exists) {
      saveFavorites([...current, attraction]);
    }
  }

  /* ========================================
     REMOVE FAVORITE
  ======================================== */

  // Removes an attraction using its unique identifier.
  function removeFavorite(id: string | number) {
    saveFavorites(
      readFavorites().filter((item) => item.id !== id)
    );
  }

  /* ========================================
     CHECK FAVORITE STATUS
  ======================================== */

  // Determines whether an attraction is already saved.
  function isFavorite(id: string | number) {
    return favorites.some((item) => item.id === id);
  }

  /* ========================================
     TOGGLE FAVORITE
  ======================================== */

  // Adds or removes an attraction based on its saved status.
  function toggleFavorite(attraction: FavoriteAttraction) {
    const current = readFavorites();

    if (current.some((item) => item.id === attraction.id)) {
      removeFavorite(attraction.id);
    } else {
      addFavorite(attraction);
    }
  }

  /* ========================================
     CLEAR FAVORITES
  ======================================== */

  // Removes all attractions from the favorites collection.
  function clearFavorites() {
    saveFavorites([]);
  }

  /* ========================================
     PUBLIC HOOK INTERFACE
  ======================================== */

  // Exposes state, calculated totals, and reusable operations.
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