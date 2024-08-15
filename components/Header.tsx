import { useState } from "react";
import { View, Text, Pressable, Alert } from "react-native";
import { Picker } from "@react-native-picker/picker";
import { DrawerActions, useRoute } from "@react-navigation/native";
import { useNavigation } from "expo-router";
import { FontAwesome, EvilIcons, MaterialIcons } from "@expo/vector-icons";
import ProgressBar from "./ProgressBar";

import styles from "@/constants/styles";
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
            <FontAwesome name={"navicon"} size={24} color={"white"} />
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
            <MaterialIcons name="delete-outline" size={24} color="white" />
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
              color="white"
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
