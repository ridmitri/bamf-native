import { useState, useEffect, useCallback } from "react";
import {
  Image,
  Text,
  View,
  Pressable,
  ScrollView,
  SafeAreaView,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import { Swipeable } from "react-native-gesture-handler";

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
  const [pickerVisible, setPickerVisible] = useState(false);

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
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView style={styles.layout}>
        <View style={styles.header}>
          <Text
            style={styles.subheader}
            onPress={() => setPickerVisible(!pickerVisible)}
          >
            Frage {currentIndex + 1}/310
          </Text>
          <Text style={styles.subheader}>Pontos {score.size}</Text>
        </View>
        {pickerVisible && (
          <Picker
            onValueChange={(value) => {
              onGoto(0, value)();
              setPickerVisible(false);
            }}
            selectedValue={currentIndex}
          >
            {data.map((item, index) => (
              <Picker.Item
                color="white"
                key={item.id}
                value={index}
                label={String(index + 1)}
              />
            ))}
          </Picker>
        )}
        <View style={[styles.container, styles.boxShadow]}>
          <View style={styles.containerBg}>
            <View style={styles.wrapper}>
              <Text style={styles.h3}>{current.question}</Text>
              {cleanPic && (
                <Image
                  style={styles.picture}
                  resizeMode="contain"
                  source={cleanPic}
                />
              )}
            </View>
          </View>
        </View>
        <View style={styles.ul}>
          {current.options.map((label, value) => (
            <View key={label} style={[styles.li, styles.boxShadow, styles[getClassName(value)]]}>
              <Pressable onPress={handleAnswer(value)}>
                <Text style={[styles.label, styles[getClassName(value)]]}>
                  {label}
                </Text>
              </Pressable>
            </View>
          ))}
        </View>
        <View style={[styles.controls, styles.boxShadow]}>
          <Pressable onPress={onGoto(-1)} style={[styles.control, styles.prev]}>
            <Text style={[styles.button]}>Prev</Text>
          </Pressable>
          <View style={[styles.controlDivider]} />
          <Pressable onPress={onGoto(1)} style={[styles.control]}>
            <Text style={[styles.button]}>Next</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

export default Main;
