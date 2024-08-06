import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Drawer } from "expo-router/drawer";
import { StorageProvider } from "@/hooks/useStorage";
import "react-native-reanimated";
import { useColorScheme } from "@/hooks/useColorScheme";
import { LERNEN, GESPEICHERTE, PRUEFUNG } from "@/constants";

export default function Layout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <StorageProvider>
        <GestureHandlerRootView>
          <Drawer
            screenOptions={{
              headerShown: false,
            }}
          >
            <Drawer.Screen
              name="index"
              options={{
                drawerLabel: LERNEN,
                title: "Learn",
              }}
            />
            <Drawer.Screen
              name="favorites"
              options={{
                drawerLabel: GESPEICHERTE,
                title: "Favorites",
              }}
            />
            <Drawer.Screen
              name="examination"
              options={{
                drawerLabel: PRUEFUNG,
                title: "Examination",
              }}
            />
          </Drawer>
        </GestureHandlerRootView>
      </StorageProvider>
    </ThemeProvider>
  );
}
