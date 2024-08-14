import { faker } from "@faker-js/faker";
import { createFavoriteList } from "@/mocks/favorite";
import { createQuizEntityList } from "@/mocks/entity";
import { getFavoritesData } from ".";

describe("getFavoritesData", () => {
  it("should pick entries from the data by provided favorites ids", () => {
    const data = createQuizEntityList([
      { id: "17613" },
      { id: "17596" },
      { id: "17888" },
    ]);
    const favorites = createFavoriteList([{ id: "17613" }]);
    const result = getFavoritesData(favorites, data);
    expect(result).toEqual([data[0]]);
  });

  it("should return favorites sorted in reverse chronological order", () => {
    const data = createQuizEntityList([
      { id: "17613" },
      { id: "17596" },
      { id: "17888" },
    ]);
    const favorites = createFavoriteList([
      // past
      { id: "17613", createdAt: faker.date.past().toISOString() },
      // today
      { id: "17888", createdAt: new Date().toISOString() },
    ]);
    const result = getFavoritesData(favorites, data);
    expect(result).toEqual([data[2], data[0]]);
  });
});
