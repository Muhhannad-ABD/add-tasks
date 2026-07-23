import "./App.css";
import TodoList from "./todoList";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { TodosContext } from "./contexts/todoContext";
import { v4 as uuidv4 } from "uuid";
import { useState } from "react";

const InitialTodos = [
  {
    id: uuidv4(),
    title: "المهمة الاولى",
    details: "التفاصيل الخاصة بالمهمة الاولى",
    isCompleted: false,
  },
  {
    id: uuidv4(),
    title: "المهمة الثانية",
    details: "التفاصيل الخاصة بالمهمة الثانية",
    isCompleted: false,
  },
];

const theme = createTheme({
  palette: {
    primary: {
      main: "#1976d2",
    },
  },
  typography: {
    fontFamily: "Alexandria",
  },
});
function App() {
  const [todos, setTodos] = useState(InitialTodos);
  return (
    <ThemeProvider theme={theme}>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          direction: "rtl",
        }}
      >
        <TodosContext.Provider value={{ todos, setTodos }}>
          <TodoList />
        </TodosContext.Provider>
      </div>
    </ThemeProvider>
  );
}

export default App;
