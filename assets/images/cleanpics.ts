import { ImageSourcePropType } from "react-native";

const cleanpics: Record<string, ImageSourcePropType> = {
  "17212": require("./cleanpics/17212.png"),
  "17213": require("./cleanpics/17213.png"),
  "17234": require("./cleanpics/17234.png"),
  "17255": require("./cleanpics/17255.png"),
  "17314": require("./cleanpics/17314.png"),
  "17315": require("./cleanpics/17315.png"),
  "17370": require("./cleanpics/17370.png"),
  "17379": require("./cleanpics/17379.png"),
  "17428": require("./cleanpics/17428.png"),
  "17437": require("./cleanpics/17437.png"),
  "17518": require("./cleanpics/17518.png"),
  "17536": require("./cleanpics/17536.png"),
  "17617": require("./cleanpics/17617.png"),
};

export default cleanpics;

export const getPicture = (id: string) => {
  const picture = cleanpics[id];
  if (picture) {
    return picture;
  }
  return null;
};
