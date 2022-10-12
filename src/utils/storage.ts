import { Storage } from "expo-storage";

const CHANGED_KEYS = ["bamf-v1"];
const STORAGE_KEY = "bamf.v1.progress";
const STEP_KEY = "bamf.v1.step";
const HELP_IMAGE_KEY = "bamf.v1.help";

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

export const readProgress = async () => {
  const defaultReturn = [] as StorageItem[];
  try {
    const storage = await adapter.getItem(STORAGE_KEY);
    if (typeof storage === "string") {
      return JSON.parse(storage) as StorageItem[];
    }
  } catch (e) {
    return defaultReturn;
  }
  return defaultReturn;
};

export const writeProgress = async (items: StorageItem[]) => {
  await adapter.setItem(STORAGE_KEY, JSON.stringify(items));
};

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
