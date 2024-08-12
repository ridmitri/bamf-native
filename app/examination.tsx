import { useState, useEffect } from "react";

import Quiz from "@/components//Quiz";
import shuffle from "@/utils/shuffle";
import getInitialData, { Entity } from "@/utils/initialData";
import { StorageItem } from "@/utils/storage";

const initialData = getInitialData();

export default function ExaminationScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [progress, setProgress] = useState<StorageItem[]>([]);
  const [data, setData] = useState<Entity[]>([]);

  useEffect(() => {
    if (progress.length === 0) {
      setData(shuffle(initialData, 30));
    }
  }, [progress]);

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
