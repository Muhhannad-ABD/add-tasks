import { createContext, useContext } from "react";

export type Todo = {
  id: string;
  title: string;
  details: string;
  isCompleted: boolean;
};

type TodosContextType = {
  state: { todos: Todo[] };
  dispatch: React.Dispatch<{
    type:
      | "ADD_TODO"
      | "DELETE_TODO"
      | "UPDATE_TODO"
      | "Get_TODOS"
      | "toggledCompleted";
    payload: {
      todo?: Todo | null;
      id?: string;
      newTitle?: string;
    };
  }>;
};
export const TodosContext = createContext<TodosContextType>({
  state: { todos: [] },
  dispatch: () => {},
});
// export const todosContext = createContext<Todos>([]);

export const useTodos = () => useContext(TodosContext);
export default useTodos;
