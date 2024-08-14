import type { Favorite } from "@/types";
import getInitialData from "@/utils/initialData";

export const getFavoritesData = (
  favorites: Favorite[],
  initialData = getInitialData()
) => {
  const data = favorites
    .sort(
      (a: Favorite, b: Favorite) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
    .map((item) => initialData.find((dataItem) => dataItem.id === item.id))
    .filter((item) => !!item);

  return data;
};
