import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import { TextInput } from "react-native";
import { FlatList } from "react-native";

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
      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Enter todo"
          placeholderTextColor="#ccc"
          style={styles.textInput}
          onChangeText={handleTodoInputTextChange}
        />
        <Button title="Add todo" onPress={handleAddTodoBtnClick} />
      </View>
      <FlatList
        data={todos}
        keyExtractor={(item) => item.key}
        renderItem={({ item }) => (
          <View style={styles.todoItemContainer}>
            <Text style={styles.todoText}>{item.todo}</Text>
          </View>
        )}
      />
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
  // todosContainer: {
  //   marginTop: 12,
  //   flex: 1,
  //   rowGap: 12,
  // },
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
