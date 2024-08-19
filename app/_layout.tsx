import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet } from "react-native";

import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Drawer } from "expo-router/drawer";
import { StorageProvider } from "@/hooks/useStorage";
import "react-native-reanimated";
import { LERNEN, GESPEICHERTE, PRUEFUNG } from "@/constants";
import { theme } from "@/constants/styles";

export default function Layout() {
  return (
    <StorageProvider>
      <GestureHandlerRootView>
        <LinearGradient
          start={{ x: 0, y: -1 }}
          end={{ x: 0, y: 1 }}
          locations={[0, 0.5, 0.7, 1]}
          colors={["#ee7752", "#e73c7e", "#23a6d5", "#23d5ab"]}
          style={{
            flex: 1,
          }}
        >
          <Drawer
            screenOptions={{
              headerShown: false,
              drawerStyle: {
                backgroundColor: "rgba(0,0,0,.25)",
              },
              drawerLabelStyle: styles.drawerLabel,
              drawerActiveTintColor: "black",
            }}
          >
            <Drawer.Screen
              name="index"
              options={{
                drawerLabel: LERNEN,
              }}
            />
            <Drawer.Screen
              name="favorites"
              options={{
                drawerLabel: GESPEICHERTE,
              }}
            />
            <Drawer.Screen
              name="examination"
              options={{
                drawerLabel: PRUEFUNG,
              }}
            />
          </Drawer>
        </LinearGradient>
      </GestureHandlerRootView>
    </StorageProvider>
  );
}
const styles = StyleSheet.create({
  drawerLabel: {
    fontSize: theme.fontSize * 1.2,
    color: theme.invertedTextColor,
    fontWeight: "600",
  },
});
