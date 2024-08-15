import { useCallback } from "react";
import {
  Image,
  Text,
  View,
  Pressable,
  ScrollView,
  SafeAreaView,
} from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { PanGestureHandler } from "react-native-gesture-handler";

import Header from "@/components/Header";
import useStorage from "@/hooks/useStorage";
import { roundRobin } from "@/utils/roundRobin";
import { type StorageItem, writeFavorites } from "@/utils/storage";
import { getPicture } from "@/assets/images/cleanpics";
import styles, { theme } from "@/constants/styles";
import { Favorite, QuizEntity } from "@/types";

type QuizProps = {
  currentIndex: number;
  setCurrentIndex: (currentIndex: number) => void;
  selected: number | null;
  setSelected: (selected: number | null) => void;
  progress: StorageItem[];
  setProgress: (progress: StorageItem[]) => void;
  data: QuizEntity[];
};

function Quiz(props: QuizProps) {
  const {
    currentIndex,
    setCurrentIndex,
    selected,
    setSelected,
    progress,
    setProgress,
    data,
  } = props;

  const { favorites, setFavorites } = useStorage();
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
  };

  const getClassName = (value: number) => {
    if (selected !== value || selected === null) {
      return "unselected";
    }
    return selected === current.correct ? "correct" : "wrong";
  };

  const onGoto = useCallback(
    (goto: number, selectedIndex?: number) => () => {
      const index = selectedIndex ?? currentIndex;
      const nextIndex = selectedIndex ?? roundRobin(index + goto, data.length);
      const lastAnswer = [...progress]
        .reverse()
        .find((answer) => answer.id === data[nextIndex].id);

      setSelected(lastAnswer?.value ?? null);
      setCurrentIndex(nextIndex);
    },
    [currentIndex, progress]
  );

  const onGestureEvent = (event) => {
    console.log("event", event);
  };

  const handleFavorite = (isFavorite: boolean) => () => {
    let nextFavorites: Favorite[] = [];
    if (isFavorite) {
      nextFavorites = [...favorites.filter((item) => item.id !== current.id)];
    } else {
      nextFavorites = [
        ...favorites,
        { id: current.id, createdAt: new Date(Date.now()).toISOString() },
      ];
    }

    setFavorites(nextFavorites);
    writeFavorites(nextFavorites);
  };

  const isFavorite = !!favorites.find((item) => item.id === current?.id);
  const cleanPic = getPicture(current?.id);

  return (
    <LinearGradient
      start={{ x: 0, y: -1 }}
      end={{ x: 0, y: 1 }}
      locations={[0, 0.5, 0.7, 1]}
      colors={["#ee7752", "#e73c7e", "#23a6d5", "#23d5ab"]}
      style={{
        flex: 1,
      }}
    >
      <SafeAreaView style={{ flex: 1 }}>
        <Header
          currentIndex={currentIndex}
          handlePicker={onGoto}
          progress={progress}
          resetProgress={() => {
            setProgress([]);
            setSelected(null);
            setCurrentIndex(0);
          }}
          data={data}
        />
        {current && (
          <ScrollView style={styles.layout}>
            <PanGestureHandler onGestureEvent={onGestureEvent}>
              <>
                <View style={[styles.container, styles.containerBg]}>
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
                      style={[styles.li, styles[getClassName(value)]]}
                      onPress={handleAnswer(value)}
                    >
                      <Text style={[styles.label, styles[getClassName(value)]]}>
                        {label}
                      </Text>
                    </Pressable>
                  ))}
                </View>
                {data.length > 1 && (
                  <View style={[styles.controls]}>
                    <Pressable
                      onPress={onGoto(-1)}
                      style={[styles.control, styles.prev]}
                    >
                      <Text style={[styles.button]}>Zurück</Text>
                    </Pressable>
                    <View style={[styles.controlDivider]} />
                    <Pressable onPress={onGoto(1)} style={[styles.control]}>
                      <Text style={[styles.button]}>Weiter</Text>
                    </Pressable>
                  </View>
                )}
              </>
            </PanGestureHandler>
          </ScrollView>
        )}

        {!current && (
          <View style={[styles.layout]}>
            <View style={[styles.ul, styles.container, styles.containerBg]}>
              <View style={styles.wrapper}>
                <Text>Die Liste ist leer</Text>
              </View>
            </View>
          </View>
        )}
      </SafeAreaView>
    </LinearGradient>
  );
}

export default Quiz;
