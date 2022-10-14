import { ActivityIndicator } from "react-native";
import Quiz from "./Quiz";
import useStorage from "./useStorage";

export default function LearnScreen({ navigation }) {
  const storage = useStorage();

  if (storage) {
    return <Quiz {...storage} mode="learn" navigation={navigation} />;
  }
  return <ActivityIndicator />;
}
