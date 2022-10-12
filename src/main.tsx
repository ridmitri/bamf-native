import { useState, useEffect, useCallback } from "react";
import { Image, Text, View, Pressable } from "react-native";
import cn from "classnames";
import { roundRobin } from "./utils/roundRobin";
import {
  readProgress,
  writeProgress,
  readStep,
  writeStep,
  StorageItem,
  writeHelpImage,
} from "./utils/storage";
import data from "./data.json";
import { getPicture } from "./images/cleanpics";
import styles from "./styles";

function Main() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [progress, setProgress] = useState<StorageItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const preload = async () => {
      try {
        const storage = await Promise.allSettled([readStep(), readProgress()]);
        const [index, state] = storage;
        if (state.status === "fulfilled" && index.status === "fulfilled") {
          const lastAnswer = state.value.at(-1);
          setSelected(
            lastAnswer?.index === index.value ? lastAnswer?.value : null
          );
          setCurrentIndex(index.value);
          setProgress(state.value);
        }

        setLoaded(true);
      } catch (e) {
        setLoaded(true);
      }
    };

    preload();
  }, []);

  if (loaded) {
    return (
      <PostMain
        initialIndex={currentIndex}
        initialSelected={selected}
        initialProgress={progress}
      />
    );
  }

  return null;
}

function PostMain(props) {
  const { initialIndex, initialSelected, initialProgress } = props;
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [selected, setSelected] = useState<number | null>(initialSelected);
  const [progress, setProgress] = useState<StorageItem[]>(initialProgress);

  const current = data[currentIndex];

  const handleAnswer = (value: number) => () => {
    setSelected(value);

    const answer: StorageItem = {
      id: current.id,
      createdAt: new Date(Date.now()).toISOString(),
      value,
      index: currentIndex,
      correct: current.correct,
    };

    setProgress([...progress, answer]);
    writeProgress([...progress, answer]);
  };

  const getClassName = (value: number) => {
    if (selected !== value) {
      return "unselected";
    }
    return selected === current.correct ? "correct" : "wrong";
  };

  const onGoto = useCallback(
    (goto: number, selectedIndex?: number) => () => {
      const index = selectedIndex ?? currentIndex;
      const nextIndex = roundRobin(index + goto, data.length);
      const lastAnswer = [...progress]
        .reverse()
        .find((answer) => answer.index === nextIndex);

      setSelected(lastAnswer?.value ?? null);
      setCurrentIndex(nextIndex);
      writeStep(nextIndex);
    },
    [currentIndex, progress]
  );

  const score = new Set(
    progress
      .filter((answer) => answer.correct === answer.value)
      .map((item) => item.id)
  );

  const onToggleImage = () => {
    writeHelpImage(current.id, current.question);
  };

  // const done = new Set(progress.map((item) => item.id));
  const cleanPic = getPicture(current.id);
  return (
    <View style={styles.layout}>
      <View style={styles.header}>
        <View style={styles.h2}>
          <Text style={styles.subheader}>Frage</Text>
          {/* <select
            onChange={(e) => onGoto(0, Number(e.target.value))()}
            value={currentIndex}
          >
            {data.map((item, index) => (
              <option key={item.id} value={index}>
                {index + 1}
              </option>
            ))}
          </select> */}
          <Text>{currentIndex + 1}/ 310</Text>
        </View>
        <Text style={styles.h2}>
          <Text style={styles.subheader}>Pontos</Text> {score.size}
        </Text>
      </View>
      <View style={styles.container}>
        <View style={styles.wrapper}>
          <Text style={styles.h3}>{current.question}</Text>
          {cleanPic && <Image style={styles.picture} source={cleanPic} />}
          <Pressable onPress={onToggleImage} style={styles.hilfe}>
            <Text>Hilfe anzeigen</Text>
          </Pressable>
          <View style={styles.ul}>
            {current.options.map((label, value) => (
              <View key={label} style={styles[getClassName(value)]}>
                <Pressable
                  onPress={handleAnswer(value)}
                  style={[
                    styles.label,
                    selected === value ? styles.checked : null,
                  ]}
                >
                  <Text>{label}</Text>
                </Pressable>
              </View>
            ))}
          </View>
        </View>
        <View style={styles.controls}>
          <Pressable style={styles.prev} onPress={onGoto(-1)}>
            <Text>Prev</Text>
          </Pressable>

          <Pressable onPress={onGoto(1)}>
            <Text>Next</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

export default Main;
