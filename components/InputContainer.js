import { Button, StyleSheet, TextInput, View } from "react-native";

export default function InputContainer({ onTodoTextChange, onAddBtnClick }) {
  return (
    <View style={styles.inputContainer}>
      <TextInput
        placeholder="Enter todo"
        placeholderTextColor="#ccc"
        style={styles.textInput}
        onChangeText={onTodoTextChange}
      />
      <Button title="Add todo" onPress={onAddBtnClick} />
    </View>
  );
}

const styles = StyleSheet.create({
  inputContainer: {
    rowGap: 8,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#b6b6b6",
  },
  textInput: {
    padding: 12,
    borderWidth: 1,
    borderColor: "#b6b6b6",
    borderRadius: 8,
    color: "black",
  },
});
