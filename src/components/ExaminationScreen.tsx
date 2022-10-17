import { ActivityIndicator } from "react-native";

import Quiz from "./Quiz";
import useStorage from "./useStorage";
import shuffle from "../utils/shuffle";
import initialData from "../data.json";

export default function ExaminationScreen() {
  const storage = useStorage();

  if (storage) {
    const data = shuffle(initialData, 30);
    return (
      <Quiz
        {...storage}
        mode="examination"
        data={data}
        initialIndex={0}
        initialSelected={null}
        initialProgress={[]}
      />
    );
  }
  return <ActivityIndicator />;
}
