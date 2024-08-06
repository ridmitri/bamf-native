import { useState } from "react";
import Quiz from "@/components/Quiz";
import useStorage from "@/hooks/useStorage";
import { StorageItem } from "@/utils/storage";

import data from "@/data.json";

export default function LearnScreen() {
  const { learnIndex, learnSelected, learnProgress } = useStorage();
  const [currentIndex, setCurrentIndex] = useState(learnIndex);
  const [selected, setSelected] = useState<number | null>(learnSelected);
  const [progress, setProgress] = useState<StorageItem[]>(learnProgress);

  const props = {
    currentIndex,
    setCurrentIndex,
    selected,
    setSelected,
    progress,
    setProgress,
  };

  return <Quiz {...props} data={data} />;
}
