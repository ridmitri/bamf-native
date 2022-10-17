import { useState } from "react";
import { View, Text, Pressable } from "react-native";
import { Picker } from "@react-native-picker/picker";
import {
  useNavigation,
  DrawerActions,
  useRoute,
} from "@react-navigation/native";
import { FontAwesome } from "@expo/vector-icons";
import ProgressBar from "./ProgressBar";

import styles from "../styles";

export default function Header(props) {
  const { currentIndex, handlePicker, progress, data } = props;
  const navigation = useNavigation();
  const route = useRoute();
  const [pickerVisible, setPickerVisible] = useState(false);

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
            style={[styles.subheader, styles.picker]}
            onPress={() => {
              if (data.length > 1) {
                setPickerVisible(!pickerVisible);
              }
            }}
          >
            {currentIndex + 1}/{data.length}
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
      {current && <ProgressBar progress={progress} data={data} />}
    </>
  );
}
