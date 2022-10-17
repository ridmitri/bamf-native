import React, { useState, useEffect, useContext, createContext } from "react";
import { ActivityIndicator, View } from "react-native";
import {
  readProgress,
  readStep,
  readFavorites,
  Favorite,
  StorageItem,
} from "../utils/storage";
import styles, { theme } from "../styles";

const INITIAL_STORAGE = {
  learnIndex: 0,
  learnSelected: null,
  learnProgress: [],
  favorites: [] as Favorite[],
};

type Context = {
  learnIndex: number;
  learnSelected: null | number;
  learnProgress: StorageItem[];
  favorites: Favorite[];
  setFavorites?: React.Dispatch<React.SetStateAction<Favorite[]>>;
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
        const [index, state, favorites] = storage;
        if (
          state.status === "fulfilled" &&
          index.status === "fulfilled" &&
          favorites.status === "fulfilled"
        ) {
          const lastAnswer = state.value.at(-1);
          setSelected(
            lastAnswer?.index === index.value ? lastAnswer?.value : null
          );
          setCurrentIndex(index.value);
          setProgress(state.value);
          setFavorites(favorites.value);
          console.log("favorites.value", favorites.value);
        }

        setLoaded(true);
      } catch (e) {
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
