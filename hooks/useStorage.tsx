import React, { useState, useEffect, useContext, createContext } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import {
  readProgress,
  readStep,
  readFavorites,
  StorageItem,
} from "@/utils/storage";
import type { Favorite } from "@/types";
import { theme } from "@/constants/styles";

const INITIAL_STORAGE: Context = {
  learnIndex: 0,
  learnSelected: null,
  learnProgress: [],
  favorites: [] as Favorite[],
  setFavorites: () => {},
};

type Context = {
  learnIndex: number;
  learnSelected: null | number;
  learnProgress: StorageItem[];
  favorites: Favorite[];
  setFavorites: React.Dispatch<React.SetStateAction<Favorite[]>>;
};

const StorageContext = createContext<Context & { [key: string]: unknown }>(
  INITIAL_STORAGE
);

type Props = {
  children: JSX.Element;
};

export const StorageProvider = ({ children }: Props): JSX.Element => {
  const {
    learnIndex,
    learnSelected,
    learnProgress,
    initialFavorites,
    isLoaded,
  } = useLocalStorage();

  const [favorites, setFavorites] = useState<Favorite[]>([]);

  useEffect(() => {
    if (isLoaded) {
      setFavorites(initialFavorites);
    }
  }, [isLoaded]);

  return (
    <StorageContext.Provider
      value={{
        learnIndex,
        learnSelected,
        learnProgress,
        favorites,
        setFavorites,
      }}
    >
      {isLoaded ? (
        children
      ) : (
        <View style={styles.fullSCreen}>
          <ActivityIndicator size="large" color={theme.primaryColor} />
        </View>
      )}
    </StorageContext.Provider>
  );
};

export default function useStorage() {
  return useContext(StorageContext);
}

function useLocalStorage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [progress, setProgress] = useState<StorageItem[]>([]);
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const preload = async () => {
      try {
        const storage = await Promise.allSettled([
          readStep(),
          readProgress(),
          readFavorites(),
        ]);
        const [step, progress, favorites] = storage;
        if (
          progress.status === "fulfilled" &&
          step.status === "fulfilled" &&
          favorites.status === "fulfilled"
        ) {
          const lastAnswer = progress.value.at(-1);
          setSelected(
            lastAnswer?.index === step.value ? lastAnswer?.value : null
          );
          setCurrentIndex(step.value);
          setProgress(progress.value);
          setFavorites(favorites.value);
        }

        setLoaded(true);
      } catch (err) {
        console.warn("preload Storage data", err);
        setLoaded(true);
      }
    };

    preload();
  }, []);

  return {
    learnIndex: currentIndex,
    learnSelected: selected,
    learnProgress: progress,
    initialFavorites: favorites,
    isLoaded: loaded,
  };
}

const styles = StyleSheet.create({
  fullSCreen: {
    flex: 1,
    justifyContent: "center",
    flexDirection: "row",
  },
});
