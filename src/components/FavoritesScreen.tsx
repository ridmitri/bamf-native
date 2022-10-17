import { useState, useEffect } from "react";

import useStorage from "./useStorage";
import Quiz from "./Quiz";
import initialData from "../data.json";
import { Favorite, StorageItem } from "../utils/storage";
import { roundRobin } from "../utils/roundRobin";

const getFavoritesData = (favorites) => {
  const sortedData = favorites.sort(
    (a: Favorite, b: Favorite) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  const data = sortedData.map((item) =>
    initialData.find((dataItem) => dataItem.id === item.id)
  );

  console.log('favorites data', data, sortedData, favorites)

  return data;
};

export default function FavoritesScreen() {
  const { favorites } = useStorage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [progress, setProgress] = useState<StorageItem[]>([]);

  useEffect(() => {
    const nextIndex = roundRobin(currentIndex, favorites.length);
    setCurrentIndex(nextIndex);
    const favoritesIds = favorites.map((item) => item.id);
    const nextProgress = progress.filter((item) =>
      favoritesIds.includes(item.id)
    );

    const nextData = getFavoritesData(favorites);
    const current = nextData[nextIndex];

    const lastAnswer = [...nextProgress]
      .reverse()
      .find((answer) => answer.id === current.id);

    setSelected(lastAnswer?.value ?? null);

    const nextSelected =
      [...nextProgress].reverse().find((item) => item.id === current.id)
        ?.value || null;

    setSelected(nextSelected);
    setProgress(nextProgress);
  }, [favorites]);

  const props = {
    currentIndex,
    setCurrentIndex,
    selected,
    setSelected,
    progress,
    setProgress,
  };

  return <Quiz data={getFavoritesData(favorites)} {...props} />;
}
