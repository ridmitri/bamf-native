import { Storage } from "expo-storage";

const CHANGED_KEYS = [];

CHANGED_KEYS.forEach((key) => {
  Storage.removeItem({ key });
});

const adapter = {
  getItem: (key: string) => Storage.getItem({ key }),
  setItem: (key: string, value: unknown) => Storage.setItem({ key, value }),
};
export type StorageItem = {
  createdAt: string;
  value: number;
  index: number;
  correct: number;
  id: string;
};

const PROGRESS_KEY = "bamf.v1.progress";

export const readProgress = async () => {
  const defaultReturn = [] as StorageItem[];
  try {
    const storage = await adapter.getItem(PROGRESS_KEY);
    if (typeof storage === "string") {
      return JSON.parse(storage) as StorageItem[];
    }
  } catch (e) {
    return defaultReturn;
  }
  return defaultReturn;
};

export const writeProgress = async (items: StorageItem[]) => {
  await adapter.setItem(PROGRESS_KEY, JSON.stringify(items));
};

const STEP_KEY = "bamf.v1.step";

export const readStep = async () => {
  const defaultReturn = 0;
  try {
    const storage = await adapter.getItem(STEP_KEY);
    if (typeof storage === "string" && !Number.isNaN(Number(storage))) {
      return Number(storage);
    }
  } catch (e) {
    return defaultReturn;
  }
  return defaultReturn;
};

export const writeStep = async (step: number) => {
  await adapter.setItem(STEP_KEY, String(step));
};

type HelpImage = {
  id: string;
  question: string;
};

const HELP_IMAGE_KEY = "bamf.v1.help";

export const readHelpImage = async () => {
  const defaultReturn = [] as HelpImage[];
  try {
    const storage = await adapter.getItem(HELP_IMAGE_KEY);
    if (typeof storage === "string") {
      return JSON.parse(storage) as HelpImage[];
    }
  } catch (e) {
    return defaultReturn;
  }
  return defaultReturn;
};

export const writeHelpImage = async (id: string, question: string) => {
  const storage = await readHelpImage();
  const nextStorage: HelpImage[] = [...storage, { id, question }];
  await adapter.setItem(HELP_IMAGE_KEY, JSON.stringify(nextStorage));
};

const FAVORITES_KEY = "bamf.v1.favorites";

export type Favorite = {
  id: string;
  createdAt: string;
};

export const readFavorites = async () => {
  const defaultReturn = [] as Favorite[];
  try {
    const storage = await adapter.getItem(FAVORITES_KEY);
    if (typeof storage === "string") {
      return JSON.parse(storage) as Favorite[];
    }
  } catch (e) {
    return defaultReturn;
  }
  return defaultReturn;
};

export const writeFavorites = async (items: Favorite[]) => {
  await adapter.setItem(FAVORITES_KEY, JSON.stringify(items));
};
