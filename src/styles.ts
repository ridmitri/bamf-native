import { StyleSheet, StatusBar } from "react-native";

const backgroundColor = "#f3f3fb";
const textColor = "#2b2b2b";
const primaryColor = "#4370e7";
const secondaryColor = "#23a6d5";
const dimColor = "#8d9bc1";
const correctColor = "#23d5ab";
const wrongColor = "#e73c7e";
const fontSize = 16;
const borderRadius = 4;
const spacingStack = 10;
const spacingInline = 20;

export const theme = {
  primaryColor: "#4370e7",
};

const label = {
  fontSize,
  color: textColor,
};

const correct = {
  color: correctColor,
  borderColor: correctColor,
};

const wrong = {
  color: wrongColor,
  borderColor: wrongColor,
};

const hilfe = {
  color: primaryColor,
  backgroundColor: "none",
};

const layout = {
  paddingHorizontal: fontSize,
  marginTop: StatusBar.currentHeight,
  flex: 1,
};

const styleSheet = StyleSheet.create({
  hilfe,
  layout,
  header: {
    height: 75,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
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
  subheader: {
    marginBottom: 0.5 * fontSize,
    fontSize: fontSize * 1.2,
    color: "#fff",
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
    // paddingHorizontal: 0.4 * fontSize,
    lineHeight: 1.2 * fontSize,
    // borderWidth: 2,
    // borderColor: primaryColor,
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
    color: "white",
    fontWeight: "600",
  },
  modeSwitch: {
    flexDirection: "row",
    paddingTop: spacingStack,
    justifyContent: "space-between",
  },
  modeButton: {
    color: "white",
  },
});

export default styleSheet;
