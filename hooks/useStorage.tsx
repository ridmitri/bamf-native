import React, { useState, useEffect, useContext, createContext } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import {
  readProgress,
  readStep,
  readFavorites,
  writeFavorites,
  StorageItem,
  writeStep,
  writeProgress,
} from "@/utils/storage";
import type { Favorite } from "@/types";
import { theme } from "@/constants/styles";

const INITIAL_STORAGE: Context = {
  currentIndex: 0,
  progress: [],
  favorites: [] as Favorite[],
  setFavorites: () => {},
  setCurrentIndex: () => {},
  setProgress: () => {},
  getLastSelectedValue: () => null,
};

type Context = {
  currentIndex: number;
  setCurrentIndex: (currentIndex: number) => void;
  progress: StorageItem[];
  setProgress: (progress: StorageItem[]) => void;
  getLastSelectedValue: () => number | null;
  favorites: Favorite[];
  setFavorites: (items: Favorite[]) => void;
};

const StorageContext = createContext<Context & { [key: string]: unknown }>(
  INITIAL_STORAGE
);

type Props = {
  children: JSX.Element;
};

export const StorageProvider = ({ children }: Props): JSX.Element => {
  const [currentIndex, setCurrentIndex] = useState(0);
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
        if (progress.status === "fulfilled" && step.status === "fulfilled") {
          setCurrentIndex(step.value);
          setProgress(progress.value);
        } else {
          console.warn("Storage error: progress can not be restored.");
        }

        if (favorites.status === "fulfilled") {
          setFavorites(favorites.value);
        } else {
          console.warn("Storage error: favorites can not be restored.");
        }
      } catch (err) {
        console.warn("preload Storage data", err);
      }
      setLoaded(true);
    };

    preload();
  }, []);

  return (
    <StorageContext.Provider
      value={{
        currentIndex,
        setCurrentIndex: (nextIndex: number) => {
          setCurrentIndex(nextIndex);
          writeStep(nextIndex);
        },
        progress,
        setProgress: (currentProgress: StorageItem[]) => {
          writeProgress(currentProgress);
          setProgress(currentProgress);
        },
        getLastSelectedValue: () => {
          const lastAnswer = progress.at(-1);
          return lastAnswer?.index === currentIndex ? lastAnswer.value : null;
        },
        favorites,
        setFavorites: (items: Favorite[]) => {
          setFavorites(items);
          writeFavorites(items);
        },
      }}
    >
      {loaded ? (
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

const styles = StyleSheet.create({
  fullSCreen: {
    flex: 1,
    justifyContent: "center",
    flexDirection: "row",
  },
});
