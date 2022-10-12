import { StyleSheet, StatusBar } from "react-native";

const backgroundColor = "#f3f3fb";
const textColor = "#2b2b2b";
const primaryColor = "#4370e7";
const secondaryColor = "#23a6d5";
const dimColor = "#8d9bc1";
const correctColor = "#23d5ab";
const wrongColor = "#e73c7e";
const fontSize = 20;
const borderRadius = 10;
const spacingStack = 10;
const spacingInline = 20;

const h3 = {
  paddingTop: spacingStack * 2,
  fontSize: fontSize * 1.2,
  color: textColor,
};

const subheader = {
  marginBottom: 0.5 * fontSize,
  fontSize: fontSize * 1.5,
  color: "#fff",
};

const picture = {
  marginTop: spacingStack * 2,
  width: "100%",
};

const ul = {
  marginBottom: spacingStack,
};

const li = {
  paddingVertical: 0.4 * fontSize,
  paddingHorizontal: 0.4 * fontSize,
  lineHeight: 1.2 * fontSize,
  borderWidth: 1,
  borderColor: primaryColor,
  marginBottom: fontSize,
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

const wrapper = {
  paddingHorizontal: spacingInline,
};

const styleSheet = StyleSheet.create({
  hilfe,
  layout,
  wrapper,
  container: {
    backgroundColor: backgroundColor,
    borderRadius: borderRadius,
    overflow: "hidden",
    shadowColor: "#171717",
    shadowOffset: { width: -2, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    marginBottom: 20
  },
  header: {
    height: 75,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  h3,
  subheader,
  picture,
  ul,
  li,
  label,
  correct,
  wrong,
  controls: {
    flexDirection: "row",
    // justifyContent: "",
    height: 60,
  },
  control: {
    flex: 1,
    alignSelf: "stretch",
    backgroundColor: primaryColor,
    alignItems: "center",
    justifyContent: "center",
  },
  prev: {
    backgroundColor: dimColor,
  },
  button: {
    fontSize: fontSize * 1.2,
    color: "white",
  },
});

export default styleSheet;
