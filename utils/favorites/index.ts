import { map, find, sort } from "remeda";
import type { Favorite } from "@/types";
import getInitialData from "@/utils/initialData";

export const getFavoritesData = (
  favorites: Favorite[],
  initialData = getInitialData()
) => {
  const sortedData = favorites.sort(
    (a: Favorite, b: Favorite) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  console.log('get-favorites', favorites)
  console.log('get-initialData', initialData)

  const data = sortedData.map((item) =>
    initialData.find((dataItem) => dataItem.id === item.id)
  );

  return data;
};
