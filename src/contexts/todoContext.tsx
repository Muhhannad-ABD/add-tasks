import { createContext } from "react";
export type Todo = {
  id: string;
  title: string;
  details: string;
  isCompleted: boolean;
};

type TodosContextType = {
  todos: Todo[];
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
};
export const TodosContext = createContext<TodosContextType>({
  todos: [],
  setTodos: () => {},
});
