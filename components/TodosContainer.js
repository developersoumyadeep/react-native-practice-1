import { FlatList } from "react-native";
import TodoItem from "./TodoItem";

export default function TodosContainer({ todos }) {
  return (
    <FlatList
      data={todos}
      keyExtractor={(item) => item.key}
      renderItem={({ item }) => <TodoItem text={item.todo} />}
    />
  );
}
