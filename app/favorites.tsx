import { useState, useEffect } from "react";

import useStorage from "@/hooks/useStorage";
import Quiz from "@/components/Quiz";
import { type StorageItem } from "@/utils/storage";
import { roundRobin } from "@/utils/roundRobin";
import { getFavoritesData } from "@/utils/favorites";

type ScreenState = {
  selected: number | null;
  currentIndex: number;
  progress: StorageItem[];
};

const INITIAL_STATE: ScreenState = {
  selected: null,
  currentIndex: 0,
  progress: [],
};

export default function FavoritesScreen() {
  const { favorites } = useStorage();
  const [state, setState] = useState<ScreenState>(INITIAL_STATE);

  useEffect(() => {
    setState(({ progress, currentIndex }) => {
      const nextIndex = roundRobin(currentIndex, favorites.length);
      const favoritesIds = favorites.map((item) => item.id);
      const nextProgress = progress.filter((item) =>
        favoritesIds.includes(item.id)
      );
      const favoritesData = getFavoritesData(favorites);
      const nextSelected =
        nextProgress.find((item) => item.id === favoritesData[nextIndex].id)
          ?.value ?? null;

      return {
        currentIndex: nextIndex,
        progress: nextProgress,
        selected: nextSelected,
      };
    });
  }, [favorites]);

  const props = {
    ...state,
    setCurrentIndex: (currentIndex: number) =>
      setState((state) => ({ ...state, currentIndex })),

    setSelected: (selected: number | null) =>
      setState((state) => ({ ...state, selected })),

    setProgress: (progress: StorageItem[]) =>
      setState((state) => ({ ...state, progress })),
  };

  return <Quiz data={getFavoritesData(favorites)} {...props} />;
}
