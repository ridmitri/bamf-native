import { useState, useCallback } from "react";
import {
  Image,
  Text,
  View,
  Pressable,
  ScrollView,
  SafeAreaView,
} from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import Header from "./Header";
import { roundRobin } from "./utils/roundRobin";
import {
  writeProgress,
  writeStep,
  StorageItem,
  writeFavorites,
  Favorite,
} from "./utils/storage";
import data from "./data.json";
import { getPicture } from "./images/cleanpics";
import styles, { theme } from "./styles";

function Quiz(props) {
  const { initialIndex, initialSelected, initialProgress, initialFavorites } =
    props;
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [selected, setSelected] = useState<number | null>(initialSelected);
  const [progress, setProgress] = useState<StorageItem[]>(initialProgress);
  const [favorites, setFavorites] = useState<Favorite[]>(initialProgress);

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

  const cleanPic = getPicture(current.id);

  const handleFavorite = (isFavorite) => () => {
    let nextFavorites = [];
    if (isFavorite) {
      nextFavorites = [...favorites.filter((item) => item.id !== current.id)];
    } else {
      nextFavorites = [...favorites, { id: current.id }];
    }

    setFavorites(nextFavorites);
    writeFavorites(nextFavorites);
  };

  const isFavorite = favorites.find((item) => item.id === current.id);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView style={styles.layout}>
        <Header
          currentIndex={currentIndex}
          handlePicker={onGoto}
          progress={progress}
          data={data}
        />
        <View style={[styles.container, styles.boxShadow, styles.containerBg]}>
          <View style={styles.wrapper}>
            <View style={styles.h3}>
              <Text style={styles.question}>{current.question}</Text>
              <Pressable
                style={styles.favorite}
                onPress={handleFavorite(isFavorite)}
              >
                <FontAwesome
                  name={isFavorite ? "star" : "star-o"}
                  size={24}
                  color={theme.primaryColor}
                />
              </Pressable>
            </View>
            {cleanPic && (
              <Image
                style={styles.picture}
                resizeMode="contain"
                source={cleanPic}
              />
            )}
          </View>
        </View>

        <View style={styles.ul}>
          {current.options.map((label, value) => (
            <Pressable
              key={label}
              style={[styles.li, styles.boxShadow, styles[getClassName(value)]]}
              onPress={handleAnswer(value)}
            >
              <Text style={[styles.label, styles[getClassName(value)]]}>
                {label}
              </Text>
            </Pressable>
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

export default Quiz;
