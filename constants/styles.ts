import { StyleSheet, StatusBar } from "react-native";

const backgroundColor = "#f3f3fb";
const textColor = "#2b2b2b";
const invertedTextColor = backgroundColor;
const primaryColor = "#4370e7";
const secondaryColor = "#23a6d5";
const dimColor = "#8d9bc1";
const correctColor = "#23d5ab";
const wrongColor = "#e73c7e";
const fontSize = 16;
const borderRadius = 4;
const spacingStack = 10;
const spacingInline = 20;

const tintColorLight = "#0a7ea4";
const tintColorDark = "#fff";

export const Colors = {
  light: {
    text: "#11181C",
    background: "#fff",
    tint: tintColorLight,
    icon: "#687076",
    tabIconDefault: "#687076",
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: "#ECEDEE",
    background: "#151718",
    tint: tintColorDark,
    icon: "#9BA1A6",
    tabIconDefault: "#9BA1A6",
    tabIconSelected: tintColorDark,
  },
};

export const theme = {
  primaryColor: "#4370e7",
  secondaryColor: "#23a6d5",
  correctColor: "#23d5ab",
  gradOrange: "#ee7752",
  spacingStack: 10,
};

const label = {
  fontSize,
  color: textColor,
};

const correct = {
  color: tintColorDark,
  backgroundColor: correctColor,
};

const wrong = {
  backgroundColor: wrongColor,
  color: tintColorDark,
};

const hilfe = {
  color: primaryColor,
  backgroundColor: "none",
};

const styleSheet = StyleSheet.create({
  hilfe,
  fullSCreen: {
    flex: 1,
    justifyContent: "center",
    flexDirection: "row",
  },
  layout: {
    flex: 1,
    paddingHorizontal: spacingStack * 2,
  },
  navigation: {
    opacity: 0.85,
    
  },
  undo: {
    width: 40,
    justifyContent: "center",
    alignItems: "flex-end",
  },
  delete: {
    width: 30,
    justifyContent: "center",
    alignItems: "flex-end",
    opacity: 0.75,
  },
  header: {
    paddingHorizontal: spacingStack * 2,
    marginTop: StatusBar.currentHeight,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    height: 60,
  },
  subheader: {
    alignItems: "center",
    flex: 1,
    fontSize: fontSize * 1.2,
    fontWeight: "600",
    color: "#fff",
    textAlign: "center",
  },
  picker: {
    fontSize: fontSize,
    fontWeight: "600",
    color: "#fff",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, .5)",
    borderRadius: 2,
  },
  boxShadow: {
    shadowColor: "#171717",
    shadowOffset: { width: -2, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  containerBg: {
    borderRadius,
    backgroundColor,
  },
  container: {
    paddingVertical: spacingStack * 2,
    marginBottom: 20,
  },
  wrapper: {
    paddingHorizontal: spacingInline,
  },
  h3: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  question: {
    fontSize: fontSize * 1.2,
    lineHeight: fontSize * 1.5,
    color: textColor,
    flex: 1,
  },
  favorite: {
    width: spacingStack * 3,
    height: spacingStack * 3,
    alignItems: "flex-end",
    justifyContent: "flex-end",
    alignSelf: "flex-end",
  },
  picture: {
    width: "auto",
    marginTop: spacingStack,
  },
  ul: {
    marginBottom: spacingStack,
  },
  li: {
    padding: spacingInline,
    lineHeight: 1.2 * fontSize,
    borderRadius,
    backgroundColor,
    marginBottom: fontSize,
  },
  liPressed: {
    backgroundColor: "rgba(67, 112, 231, 0.1)",
  },
  label,
  correct,
  wrong,
  controls: {
    flexDirection: "row",
    height: 60,
    marginBottom: spacingStack * 2,
    borderRadius,
  },
  control: {
    flex: 1,
    alignSelf: "stretch",
    backgroundColor: primaryColor,
    alignItems: "center",
    justifyContent: "center",
    borderRadius,
  },
  controlDivider: {
    width: spacingStack * 2,
  },
  prev: {
    backgroundColor: dimColor,
  },
  button: {
    fontSize: fontSize * 1.2,
    color: invertedTextColor,
    fontWeight: "600",
  },
  drawerLabel: {
    fontSize: fontSize * 1.2,
    color: invertedTextColor,
    fontWeight: "600",
  },
});

export default styleSheet;
