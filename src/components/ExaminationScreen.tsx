import { ActivityIndicator } from "react-native";

import Quiz from "./Quiz";
import useStorage from "./useStorage";

export default function ExaminationScreen({ navigation }) {
  const storage = useStorage();

  if (storage) {
    return <Quiz {...storage} mode="examination" navigation={navigation} />;
  }
  return <ActivityIndicator />;
}
