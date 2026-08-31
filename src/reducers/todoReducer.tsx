import { v4 as uuidv4 } from "uuid";
type State = {
  todos: {
    id: string;
    title: string;
    details: string;
    isCompleted: boolean;
  }[];
};

type Action = {
  type:
    | "ADD_TODO"
    | "DELETE_TODO"
    | "UPDATE_TODO"
    | "Get_TODOS"
    | "toggledCompleted";
  payload: {
    newTitle?: string;
    id?: string;
    todo?: {
      id: string;
      title: string;
      details?: string;
      isCompleted?: boolean;
    } | null;
  };
};
export default function todoReducer(state: State, action: Action): State {
  switch (action.type) {
    case "ADD_TODO": {
      const todoToAdd = action.payload.todo;
      const newTodo = {
        id: todoToAdd?.id ?? action.payload.id ?? uuidv4(),
        title: todoToAdd?.title ?? action.payload.newTitle ?? "",
        details: todoToAdd?.details ?? "",
        isCompleted: todoToAdd?.isCompleted ?? false,
      };

      const updatedTodos = [...state.todos, newTodo];
      localStorage.setItem("todos", JSON.stringify(updatedTodos));

      return {
        ...state,
        todos: updatedTodos,
      };
    }
    case "DELETE_TODO": {
      const updatedTodos = state.todos.filter(
        (t) => t.id !== (action.payload.todo?.id ?? action.payload.id),
      );
      localStorage.setItem("todos", JSON.stringify(updatedTodos));
      return {
        ...state,
        todos: updatedTodos,
      };
    }
    case "UPDATE_TODO": {
      const updatedTodos = state.todos.map((t) => {
        const todoToUpdate = action.payload.todo;
        if (t.id === (todoToUpdate?.id ?? action.payload.id)) {
          return {
            ...t,
            title: todoToUpdate?.title || t.title,
            details: todoToUpdate?.details || t.details,
            isCompleted: todoToUpdate?.isCompleted ?? t.isCompleted,
          };
        }
        return t;
      });
      localStorage.setItem("todos", JSON.stringify(updatedTodos));
      return {
        ...state,
        todos: updatedTodos,
      };
    }
    case "Get_TODOS": {
      const storedTodos = localStorage.getItem("todos");
      if (storedTodos) {
        return {
          ...state,
          todos: JSON.parse(storedTodos),
        };
      }
      return state;
    }
    case "toggledCompleted": {
      const updatedTodos = state.todos.map((t) => {
        if (t.id === (action.payload.todo?.id ?? action.payload.id)) {
          return { ...t, isCompleted: !t.isCompleted };
        }
        return t;
      });
      localStorage.setItem("todos", JSON.stringify(updatedTodos));
      return {
        ...state,
        todos: updatedTodos,
      };
    }
    default: {
      throw new Error(`Unhandled action type: ${action.type}`);
    }
  }
}
