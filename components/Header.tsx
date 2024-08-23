import { StyleSheet, StatusBar } from "react-native";
import { useState } from "react";
import { View, Text, Pressable, Alert } from "react-native";
import { Picker } from "@react-native-picker/picker";
import { DrawerActions, useRoute } from "@react-navigation/native";
import { useNavigation } from "expo-router";
import { FontAwesome, EvilIcons, MaterialIcons } from "@expo/vector-icons";
import ProgressBar from "./ProgressBar";

import { theme } from "@/constants/styles";
import useStorage from "@/hooks/useStorage";
import { useDrawerStatus } from "@react-navigation/drawer";
import { routes } from "@/constants";
import { QuizEntity } from "@/types";
import { StorageItem } from "@/utils/storage";

const isFavoritesScreen = (name: string) => name === "favorites";

type HeaderProps = {
  currentIndex: number;
  handlePicker: (currentIndex: number, selectedIndex?: number) => () => void;
  progress: StorageItem[];
  resetProgress: () => void;
  data: QuizEntity[];
};

export default function Header(props: HeaderProps) {
  const { currentIndex, handlePicker, progress, resetProgress, data } = props;
  const { setFavorites } = useStorage();
  const navigation = useNavigation();
  const route = useRoute();
  const drawerStatus = useDrawerStatus();
  const [pickerVisible, setPickerVisible] = useState(false);
  const current = data[currentIndex];

  const createResetAlert = () =>
    Alert.alert(
      "Zurücksetzen?",
      isFavoritesScreen(route.name)
        ? "Ihr Fortschritt bei den Gespeicherten wird gelöscht"
        : "Ihr Lernfortschritt wird gelöscht.",
      [
        {
          text: "Abbrechen",
          style: "cancel",
        },
        { text: "Zurücksetzen", onPress: resetProgress },
      ]
    );

  const createDeleteAlert = () =>
    Alert.alert("Gespeicherte loschen?", "Die Liste wird leer", [
      {
        text: "Abbrechen",
        style: "cancel",
      },
      { text: "Loschen", onPress: () => setFavorites([]) },
    ]);

  return (
    <>
      <View style={styles.header}>
        {drawerStatus === "closed" && (
          <Pressable
            style={styles.navigation}
            onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
          >
            <FontAwesome name={"navicon"} size={24} color={"white"} testID="toggle-drawer"/>
          </Pressable>
        )}
        <Text style={styles.subheader}>
          {routes[route.name as keyof typeof routes]}
        </Text>
        {current && (
          <Text
            style={[styles.picker]}
            onPress={() => {
              if (data.length > 1) {
                setPickerVisible(!pickerVisible);
              }
            }}
          >
            {currentIndex + 1}/{data.length}
          </Text>
        )}
        <Pressable style={styles.undo} onPress={createResetAlert}>
          <EvilIcons name="undo" size={30} color="white" />
        </Pressable>
        {isFavoritesScreen(route.name) && (
          <Pressable style={styles.delete} onPress={createDeleteAlert}>
            <MaterialIcons name="delete-outline" size={24} color="white" semanticLabel="delete-icon" />
          </Pressable>
        )}
      </View>

      {current && data.length > 1 && pickerVisible && (
        <Picker
          onValueChange={(value) => {
            handlePicker(0, Number(value))();
            setPickerVisible(false);
          }}
          selectedValue={currentIndex}
        >
          {data.map((item, index) => (
            <Picker.Item
              color={theme.invertedTextColor}
              key={item.id}
              value={index}
              label={String(index + 1)}
            />
          ))}
        </Picker>
      )}
      {current && <ProgressBar progress={progress} data={data} />}
    </>
  );
}

const styles = StyleSheet.create({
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
    paddingHorizontal: theme.spacingStack * 2,
    marginTop: StatusBar.currentHeight,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    height: 60,
  },
  subheader: {
    alignItems: "center",
    flex: 1,
    fontSize: theme.fontSize * 1.2,
    fontWeight: "600",
    color: theme.invertedTextColor,
    textAlign: "center",
  },
  picker: {
    fontSize: theme.fontSize,
    fontWeight: "600",
    color: theme.invertedTextColor,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, .5)",
    borderRadius: 2,
  },
  drawerLabel: {
    fontSize: theme.fontSize * 1.2,
    color: theme.invertedTextColor,
    fontWeight: "600",
  },
});
