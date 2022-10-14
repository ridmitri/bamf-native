import { StyleSheet } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { FontAwesome } from "@expo/vector-icons";
import { Pressable } from "react-native";
import LearnScreen from "./components/LearnScreen";
import MistakesScreen from "./components/MistakesScreen";
import FavoritesScreen from "./components/FavoritesScreen";
import ExaminationScreen from "./components/ExaminationScreen";
import Header from "./components/Header";
import useStorage from "./components/useStorage";
import styles, { theme } from "./styles";

const Drawer = createDrawerNavigator();

export default function Main() {
  const storage = useStorage();
  return (
    <NavigationContainer>
      <Drawer.Navigator
        screenOptions={{
          headerShown: false,
        }}
      >
        <Drawer.Screen name="Learn" component={LearnScreen} />
        <Drawer.Screen name="Mistakes" component={MistakesScreen} />
        <Drawer.Screen name="Favorites" component={FavoritesScreen} />
        <Drawer.Screen name="Examination" component={ExaminationScreen} />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}
