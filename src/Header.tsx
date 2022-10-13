import { useState } from "react";
import { View, Text } from "react-native";
import { Picker } from "@react-native-picker/picker";

import styles from "./styles";

export default function Header(props) {
  const { currentIndex, handlePicker, progress, data } = props;
  const [pickerVisible, setPickerVisible] = useState(false);

  const score = new Set(
    progress
      ?.filter((answer) => answer.correct === answer.value)
      ?.map((item) => item.id)
  );

  return (
    <>
      <View style={styles.header}>
        <Text
          style={styles.subheader}
          onPress={() => setPickerVisible(!pickerVisible)}
        >
          Frage {currentIndex + 1}/{data.length}
        </Text>
        <Text style={styles.subheader}>Pontos {score.size}</Text>
      </View>
      {pickerVisible && (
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
