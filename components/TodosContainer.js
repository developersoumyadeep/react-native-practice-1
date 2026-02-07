import { FlatList } from "react-native";
import TodoItem from "./TodoItem";

export default function TodosContainer({ todos, setTodos }) {
  const handleTodoItemPress = (itemId) => {
    setTodos((todos) => todos.filter((todo) => todo.key !== itemId));
  };
  return (
    <FlatList
      data={todos}
      keyExtractor={(item) => item.key}
      renderItem={({ item }) => (
        <TodoItem
          text={item.todo}
          onPress={() => handleTodoItemPress(item.key)}
        />
      )}
    />
  );
}
