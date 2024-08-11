import { useState } from "react";
import Quiz from "@/components/Quiz";
import useStorage from "@/hooks/useStorage";
import { writeProgress, writeStep, StorageItem } from "@/utils/storage";
import data from "@/data.json";

export default function LearnScreen() {
  const { learnIndex, learnSelected, learnProgress } = useStorage();
  const [currentIndex, setCurrentIndex] = useState(learnIndex);
  const [selected, setSelected] = useState<number | null>(learnSelected);
  const [progress, setProgress] = useState<StorageItem[]>(learnProgress);

  const props = {
    currentIndex,
    setCurrentIndex: (nextIndex) => {
      setCurrentIndex(nextIndex);
      writeStep(nextIndex);
    },
    selected,
    setSelected,
    progress,
    setProgress: (currentProgress, answer) => {
      if (answer) {
        writeProgress([...currentProgress, answer]);
        setProgress([...currentProgress, answer]);
      }
    },
  };

  return <Quiz {...props} data={data} />;
}
