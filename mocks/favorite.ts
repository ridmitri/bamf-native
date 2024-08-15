import { faker } from "@faker-js/faker";
import { Favorite } from "@/types";
import clone from "@ungap/structured-clone";

export const createFavorite = (favorite: Partial<Favorite> = {}): Favorite => {
  const item: Favorite = {
    id: faker.string.nanoid(5),
    createdAt: faker.date.recent().toISOString(),
    ...favorite,
  };
  return clone(item);
};

export const createFavoriteList = (
  favoriteList: Partial<Favorite>[] | number = []
) => {
  if (typeof favoriteList === "number") {
    return Array.from({ length: favoriteList }).map(() => createFavorite());
  }
  return favoriteList.map(createFavorite);
};
