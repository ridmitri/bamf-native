import { useState } from "react";
import { View, Text, Pressable } from "react-native";
import { Picker } from "@react-native-picker/picker";
import {
  useNavigation,
  DrawerActions,
  useRoute,
} from "@react-navigation/native";
import { FontAwesome } from "@expo/vector-icons";

import { PRUEFUNG } from "../constants";

import styles from "../styles";

export default function Header(props) {
  const { currentIndex, handlePicker, progress, data } = props;
  const navigation = useNavigation();
  const route = useRoute();
  const [pickerVisible, setPickerVisible] = useState(false);

  const score = new Set(
    progress
      ?.filter((answer) => answer.correct === answer.value)
      ?.map((item) => item.id)
  );

  const current = data[currentIndex];

  return (
    <>
      <View style={styles.header}>
        <Pressable
          style={styles.navigation}
          onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
        >
          <FontAwesome name={"navicon"} size={24} color={"white"} />
        </Pressable>
        <Text style={styles.subheader}>{route.name}</Text>
        {current && (
          <Text
            style={styles.subheader}
            onPress={() => {
              if (data.length > 1) {
                setPickerVisible(!pickerVisible);
              }
            }}
          >
            {currentIndex + 1}/{data.length}
            {route.name !== PRUEFUNG && `(${score.size})`}
          </Text>
        )}
      </View>
      {current && data.length > 1 && pickerVisible && (
        <Picker
          onValueChange={(value) => {
            handlePicker(0, value)();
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
    </>
  );
}
