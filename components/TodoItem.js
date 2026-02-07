import { Pressable, StyleSheet, Text, View } from "react-native";

export default function TodoItem({ text, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.todoItemContainer,
        pressed && { opacity: 0.7 },
      ]}
    >
      <Text style={styles.todoText}>{text}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  todoItemContainer: {
    marginTop: 8,
    marginBottom: 8,
    padding: 16,
    backgroundColor: "purple",
    borderRadius: 8,
  },
  todoText: {
    color: "white",
    fontWeight: "800",
  },
});
