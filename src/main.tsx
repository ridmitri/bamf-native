import { useState, useEffect } from "react";

import Quiz from "./Quiz";
import {
  readProgress,
  readStep,
  readFavorites,
  Favorite,
  StorageItem,
} from "./utils/storage";

function Main() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [progress, setProgress] = useState<StorageItem[]>([]);
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const preload = async () => {
      try {
        const storage = await Promise.allSettled([
          readStep(),
          readProgress(),
          readFavorites(),
        ]);
        const [index, state, favorites] = storage;
        if (
          state.status === "fulfilled" &&
          index.status === "fulfilled" &&
          favorites.status === "fulfilled"
        ) {
          const lastAnswer = state.value.at(-1);
          setSelected(
            lastAnswer?.index === index.value ? lastAnswer?.value : null
          );
          setCurrentIndex(index.value);
          setProgress(state.value);
          setFavorites(favorites.value);
        }

        setLoaded(true);
      } catch (e) {
        setLoaded(true);
      }
    };

    preload();
  }, []);

  if (loaded) {
    return (
      <Quiz
        initialIndex={currentIndex}
        initialSelected={selected}
        initialProgress={progress}
        initialFavorites={favorites}
      />
    );
  }

  return null;
}

export default Main;
