import { ActivityIndicator } from "react-native";
import Quiz from "./Quiz";
import useStorage from "./useStorage";

export default function FavoritesScreen({ navigation }) {
  const storage = useStorage();

  if (storage) {
    return <Quiz {...storage} mode="favorites" navigation={navigation} />;
  }
  return <ActivityIndicator />;
}
