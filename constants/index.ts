import Constants from "expo-constants";

const env = Constants.expoConfig.extra;

export default env;

export const LERNEN = "Lernen";
export const GESPEICHERTE = "Gespeicherte";
export const PRUEFUNG = "Prüfung";

export const routes = {
  index: LERNEN,
  favorites: GESPEICHERTE,
  examination: PRUEFUNG
}
