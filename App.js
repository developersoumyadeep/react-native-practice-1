import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Button, Modal, StyleSheet, View } from "react-native";
import InputModal from "./components/InputModal";
import TodosContainer from "./components/TodosContainer";

export default function App() {
  const [todoInputText, setTodoInputText] = useState("");
  const [todos, setTodos] = useState([]);
  const [modalIsOpen, setModalIsOpen] = useState(false);

  const handleTodoInputTextChange = (todoInputTextValue) => {
    setTodoInputText(todoInputTextValue);
  };

  const handleAddTodoBtnClick = () => {
    setTodos((todos) => {
      return [
        ...todos,
        {
          todo: todoInputText,
          key: Math.random().toString(),
        },
      ];
    });
    setModalIsOpen(false);
  };
  return (
    <View style={styles.appContainer}>
      <StatusBar style="auto" />
      <Button title="Open modal" onPress={() => setModalIsOpen(true)} />
      {modalIsOpen && (
        <InputModal
          onAddBtnClick={handleAddTodoBtnClick}
          onTodoTextChange={handleTodoInputTextChange}
          onCloseModal={() => setModalIsOpen(false)}
        />
      )}
      <TodosContainer todos={todos} setTodos={setTodos} />
    </View>
  );
}

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    paddingTop: 80,
    paddingInline: 16,
    backgroundColor: "white",
  },
});
