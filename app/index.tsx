import { useState } from "react";
import Quiz from "@/components/Quiz";
import useStorage from "@/hooks/useStorage";
import getInitialData from "@/utils/initialData";

export default function LearnScreen() {
  const {
    currentIndex,
    setCurrentIndex,
    getLastSelectedValue,
    progress,
    setProgress,
  } = useStorage();

  const lastSelected = getLastSelectedValue();
  const [selected, setSelected] = useState<number | null>(lastSelected);
  const props = {
    currentIndex,
    setCurrentIndex,
    selected,
    setSelected,
    progress,
    setProgress,
  };

  return <Quiz {...props} data={getInitialData()} />;
}
