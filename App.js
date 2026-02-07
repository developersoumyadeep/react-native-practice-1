import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { StyleSheet, View } from "react-native";
import InputContainer from "./components/InputContainer";
import TodosContainer from "./components/TodosContainer";

export default function App() {
  const [todoInputText, setTodoInputText] = useState("");
  const [todos, setTodos] = useState([]);

  const handleTodoInputTextChange = (todoInputTextValue) => {
    setTodoInputText(todoInputTextValue);
  };

  const handleAddTodoBtnClick = () => {
    console.log("Add todo btn pressed");
    setTodos((todos) => {
      return [
        ...todos,
        {
          todo: todoInputText,
          key: Math.random().toString(),
        },
      ];
    });
  };
  return (
    <View style={styles.appContainer}>
      <StatusBar style="auto" />
      <InputContainer
        onAddBtnClick={handleAddTodoBtnClick}
        onTodoTextChange={handleTodoInputTextChange}
      />
      <TodosContainer todos={todos} />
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
