import { ActivityIndicator, Text } from "react-native";
import useStorage from "./useStorage";
import Quiz from "./Quiz";
import initialData from "../data.json";
import { Favorite } from "../utils/storage";

export default function FavoritesScreen() {
  const storage = useStorage();

  if (storage) {
    const { initialFavorites } = storage;
    const favoritesIds = initialFavorites.map((item) => item.id);

    if (favoritesIds.length) {
      const sortedData = initialFavorites.sort(
        (a: Favorite, b: Favorite) =>
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
      );

      const data = sortedData.map((item) =>
        initialData.find((dataItem) => dataItem.id === item.id)
      );

      return (
        <Quiz
          {...storage}
          data={data}
          initialIndex={0}
          initialSelected={null}
          initialProgress={[]}
        />
      );
    }
    return <Text>No Data</Text>;
  }
  return <ActivityIndicator />;
}
