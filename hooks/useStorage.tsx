import React, { useState, useEffect, useContext, createContext } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import {
  readProgress,
  readStep,
  readFavorites,
  writeFavorites,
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
        if (progress.status === "fulfilled" && step.status === "fulfilled") {
          const lastAnswer = progress.value.at(-1);
          setSelected(
            lastAnswer?.index === step.value ? lastAnswer?.value : null
          );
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
        learnIndex: currentIndex,
        learnSelected: selected,
        learnProgress: progress,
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
