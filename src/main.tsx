import { NavigationContainer } from "@react-navigation/native";
import { createDrawerNavigator } from "@react-navigation/drawer";
import LearnScreen from "./components/LearnScreen";
import FavoritesScreen from "./components/FavoritesScreen";
import ExaminationScreen from "./components/ExaminationScreen";
import { StorageProvider } from "./components/useStorage";

import { LERNEN, GESPEICHERTE, PRUEFUNG } from "./constants";

const Drawer = createDrawerNavigator();

export default function Main() {
  return (
    <StorageProvider>
      <NavigationContainer>
        <Drawer.Navigator
          screenOptions={{
            headerShown: false,
          }}
        >
          <Drawer.Screen name={LERNEN} component={LearnScreen} />
          <Drawer.Screen name={GESPEICHERTE} component={FavoritesScreen} />
          <Drawer.Screen name={PRUEFUNG} component={ExaminationScreen} />
        </Drawer.Navigator>
      </NavigationContainer>
    </StorageProvider>
  );
}
