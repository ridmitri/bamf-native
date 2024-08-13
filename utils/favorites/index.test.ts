import { createFavoriteList } from "@/mocks/favorite";
import { createQuizEntityList } from "@/mocks/entity";
import { getFavoritesData } from ".";

describe("getFavoritesData", () => {
  it("should pick entries from the data by provided favorites ids", () => {
    const data = createQuizEntityList([
      { id: "17613" },
      { id: "17596" },
      { id: "1788" },
    ]);
    const favorites = createFavoriteList([{ id: "17613" }]);
    const result = getFavoritesData(favorites, data);
    expect(result).toEqual([data[0]]);
  });

  it("should return favorites sorted in reverse chronological order", () => {});
});
