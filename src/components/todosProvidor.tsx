import {TodosContext} from "../contexts/todoContext";
import { useReducer } from "react";
import todoReducer from "../reducers/todoReducer";

export function TodosContextProvider({ children }: { children: React.ReactNode }) {
    const [todos, todosDispatch] = useReducer(todoReducer, { todos: [] });
  return (
    <TodosContext.Provider value={{ state: todos, dispatch: todosDispatch }}>
      {children}
    </TodosContext.Provider>
  );
}