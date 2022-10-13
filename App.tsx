import { StatusBar } from "expo-status-bar";
import { View, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Main from "./src/main";

export default function App() {
  return (
    <View style={styles.body}>
      <LinearGradient
        start={{ x: -2, y: -2.5 }}
        end={{ x: 2, y: 1.5 }}
        locations={[0, 0.3, 0.7, 1]}
        colors={["#ee7752", "#e73c7e", "#23a6d5", "#23d5ab"]}
        style={{
          flex: 1,
        }}
      >
        <Main />
        <StatusBar style="auto" />
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  body: {
    flex: 1,
  },
});
