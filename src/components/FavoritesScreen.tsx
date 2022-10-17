import { useState, useEffect } from "react";

import useStorage from "./useStorage";
import Quiz from "./Quiz";
import initialData from "../data.json";
import { Favorite, StorageItem } from "../utils/storage";
import { roundRobin } from "../utils/roundRobin";

export default function FavoritesScreen() {
  const { favorites } = useStorage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [progress, setProgress] = useState<StorageItem[]>([]);

  const sortedData = favorites.sort(
    (a: Favorite, b: Favorite) =>
      new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
  );

  const data = sortedData.map((item) =>
    initialData.find((dataItem) => dataItem.id === item.id)
  );

  useEffect(() => {
    setCurrentIndex(roundRobin(currentIndex, favorites.length));
    setSelected(null);
    setProgress([]);
  }, [favorites.length]);

  const props = {
    currentIndex,
    setCurrentIndex,
    selected,
    setSelected,
    progress,
    setProgress,
  };
  return <Quiz data={data} {...props} />;
}
