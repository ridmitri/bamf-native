import { useState, useMemo, useEffect } from "react";

import Quiz from "@/components//Quiz";
import shuffle from "@/utils/shuffle";
import initialData from "@/data.json";
import { StorageItem } from "@/utils/storage";

export default function ExaminationScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [progress, setProgress] = useState<StorageItem[]>([]);
  const [data, setData] = useState<StorageItem[]>([]);

  useEffect(() => {
    if (progress.length === 0) {
      setData(shuffle(initialData, 30));
    }
  }, [progress, initialData]);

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
