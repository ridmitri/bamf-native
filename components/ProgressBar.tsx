import { View, StyleSheet } from "react-native";
import { theme } from "@/constants/styles";
import { QuizEntity } from "@/types";
import { StorageItem } from "@/utils/storage";

type Props = {
  data: QuizEntity[];
  progress: StorageItem[];
};

export default function Progress(props: Props) {
  const { data, progress } = props;

  const dataIds = data.map((item) => item.id);
  const done = new Set(
    progress?.filter((item) => dataIds.includes(item.id)).map((item) => item.id)
  );

  const doneCC = Math.round((done.size * 10000) / data.length) / 100;

  return (
    <View style={styles.container}>
      {doneCC === 100 ? (
        <View style={[styles.complete]} />
      ) : (
        <>
          <View style={[styles.done, { width: `${doneCC}%` }]} />
          <View style={[styles.toBeDone]} />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 10,
    flexDirection: "row",
    marginHorizontal: theme.spacingStack * 2,
    marginBottom: theme.spacingStack * 2,
    borderRadius: 4,
    overflow: "hidden",
  },
  done: {
    backgroundColor: theme.correctColor,
  },
  toBeDone: {
    flex: 1,
    backgroundColor: theme.correctColor,
    opacity: 0.2,
  },
  complete: {
    flex: 1,
    backgroundColor: theme.doneColor,
    opacity: 1,
  },
});
