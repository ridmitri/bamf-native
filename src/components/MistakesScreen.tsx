import { ActivityIndicator } from "react-native";
import Quiz from "./Quiz";
import useStorage from "./useStorage";

export default function MistakesScreen({ navigation }) {
  const storage = useStorage();

  if (storage) {
    return <Quiz {...storage} mode="mistakes" navigation={navigation} />;
  }
  return <ActivityIndicator />;
}
