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

const h3 = {
  paddingTop: spacingStack * 2,
  fontSize: fontSize * 1.2,
  color: textColor,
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
  boxShadow: {
    shadowColor: "#171717",
    shadowOffset: { width: -2, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  wrapper: {
    paddingHorizontal: spacingInline,
  },
  containerBg: {
    borderRadius,
    backgroundColor,
  },
  container: {
    marginBottom: 20,
  },
  header: {
    height: 75,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  h3,
  subheader: {
    marginBottom: 0.5 * fontSize,
    fontSize: fontSize * 1.2,
    color: "#fff",
  },
  picture: {
    width: "auto",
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
    // overflow: 'hidden'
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
});

export default styleSheet;
