import { StyleSheet, Text, View } from "react-native";

export default function TodoItem({ text }) {
  return (
    <View style={styles.todoItemContainer}>
      <Text style={styles.todoText}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  todoItemContainer: {
    marginBlock: 8,
    padding: 16,
    backgroundColor: "purple",
    borderRadius: 8,
  },
  todoText: {
    color: "white",
    fontWeight: "800",
  },
});
