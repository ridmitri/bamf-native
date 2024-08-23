import {
  Image,
  Text,
  View,
  Pressable,
  ScrollView,
  SafeAreaView,
  StyleSheet,
} from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

import Header from "@/components/Header";
import useStorage from "@/hooks/useStorage";
import { roundRobin } from "@/utils/roundRobin";
import { type StorageItem } from "@/utils/storage";
import { getPicture } from "@/assets/images/cleanpics";
import { theme } from "@/constants/styles";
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

    // track only 1 attempt per question
    // filter out existing progress when update it with the new answer
    setProgress([...progress.filter((item) => item.id !== answer.id), answer]);
  };

  const getControlStyle = (value: number) => {
    if (selected !== value || selected === null) {
      return null;
    }
    return selected === current.correct ? styles.correct : styles.wrong;
  };

  const onGoto = (goto: number, selectedIndex?: number) => () => {
    const index = selectedIndex ?? currentIndex;
    const nextIndex = selectedIndex ?? roundRobin(index + goto, data.length);
    const nextSelected =
      [...progress].find((answer) => answer.id === data[nextIndex].id)?.value ??
      null;

    setSelected(nextSelected);
    setCurrentIndex(nextIndex);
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
  };

  const isFavorite = !!favorites.find((item) => item.id === current?.id);
  const cleanPic = getPicture(current?.id);

  return (
    <LinearGradient
      start={{ x: 0, y: -1 }}
      end={{ x: 0, y: 1 }}
      locations={[0, 0.5, 0.7, 1]}
      colors={theme.mainGradient}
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
            <View style={[styles.container, styles.containerBg]}>
              <View style={styles.wrapper}>
                <View style={styles.h3}>
                  <Text style={styles.question}>{current.question}</Text>
                  <Pressable
                    style={styles.favorite}
                    onPress={handleFavorite(isFavorite)}
                    aria-selected={isFavorite}
                  >
                    <FontAwesome
                      name={isFavorite ? "star" : "star-o"}
                      size={24}
                      testID="favorite-icon"
                      color={theme.primaryColor}
                      semanticLabel="star-icon"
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
                  style={[styles.li, getControlStyle(value)]}
                  onPress={handleAnswer(value)}
                  aria-selected={selected === value && selected !== null}
                >
                  <Text style={[styles.label, getControlStyle(value)]}>
                    {label}
                    {/* {String(selected === value && selected !== null)} */}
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

const styles = StyleSheet.create({
  layout: {
    flex: 1,
    paddingHorizontal: theme.spacingStack * 2,
  },
  containerBg: {
    borderRadius: theme.borderRadius,
    backgroundColor: theme.backgroundColor,
  },
  container: {
    paddingVertical: theme.spacingStack * 2,
    marginBottom: 20,
  },
  wrapper: {
    paddingHorizontal: theme.spacingInline,
  },
  h3: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  question: {
    fontSize: theme.fontSize * 1.2,
    lineHeight: theme.fontSize * 1.5,
    color: theme.textColor,
    flex: 1,
  },
  favorite: {
    width: theme.spacingStack * 3,
    height: theme.spacingStack * 3,
    alignItems: "flex-end",
    justifyContent: "flex-end",
    alignSelf: "flex-end",
  },
  picture: {
    width: "auto",
    marginTop: theme.spacingStack,
  },
  ul: {
    marginBottom: theme.spacingStack,
  },
  li: {
    padding: theme.spacingInline,
    lineHeight: 1.2 * theme.fontSize,
    borderRadius: theme.borderRadius,
    backgroundColor: theme.backgroundColor,
    marginBottom: theme.fontSize,
  },
  liPressed: {
    backgroundColor: "rgba(67, 112, 231, 0.1)",
  },
  label: {
    fontSize: theme.fontSize,
    color: theme.textColor,
  },
  correct: {
    color: theme.invertedTextColor,
    backgroundColor: theme.correctColor,
  },
  wrong: {
    backgroundColor: theme.wrongColor,
    color: theme.invertedTextColor,
  },
  controls: {
    flexDirection: "row",
    height: 60,
    marginBottom: theme.spacingStack * 2,
    borderRadius: theme.borderRadius,
  },
  control: {
    flex: 1,
    alignSelf: "stretch",
    backgroundColor: theme.primaryColor,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: theme.borderRadius,
  },
  controlDivider: {
    width: theme.spacingStack * 2,
  },
  prev: {
    backgroundColor: theme.dimColor,
  },
  button: {
    fontSize: theme.fontSize * 1.2,
    color: theme.invertedTextColor,
    fontWeight: "600",
  },
});
