import { ActivityIndicator } from "react-native";

import Quiz from "./Quiz";
import useStorage from "./useStorage";
import data from "../data.json";

export default function LearnScreen() {
  const storage = useStorage();

  if (storage) {
    return <Quiz {...storage} data={data} />;
  }
  return <ActivityIndicator />;
}
