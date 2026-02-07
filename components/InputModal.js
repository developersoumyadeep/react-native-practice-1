import { Button, Modal, StyleSheet, TextInput, View } from "react-native";

export default function InputModal({
  onTodoTextChange,
  onAddBtnClick,
  onCloseModal,
}) {
  return (
    <Modal>
      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Enter todo"
          placeholderTextColor="#ccc"
          style={styles.textInput}
          onChangeText={onTodoTextChange}
        />
        <Button title="Add todo" onPress={onAddBtnClick} />
        <Button title="Close" onPress={onCloseModal} />
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  inputContainer: {
    flex: 1,
    paddingInline: 16,
    justifyContent: "center",
    rowGap: 8,
  },
  textInput: {
    padding: 12,
    borderWidth: 1,
    borderColor: "#b6b6b6",
    borderRadius: 8,
    color: "black",
  },
});
