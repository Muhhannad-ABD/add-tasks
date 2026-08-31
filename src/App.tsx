import "./App.css";
import TodoList from "./components/todoList";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { TodosContextProvider } from "./components/todosProvidor";
import ToastProvider from "./components/toastProvidor";
// import { v4 as uuidv4 } from "uuid";
// import { useState } from "react";
// const InitialTodos = [
//   {
//     id: uuidv4(),
//     title: "المهمة الاولى",
//     details: "التفاصيل الخاصة بالمهمة الاولى",
//     isCompleted: false,
//   },
//   {
//     id: uuidv4(),
//     title: "المهمة الثانية",
//     details: "التفاصيل الخاصة بالمهمة الثانية",
//     isCompleted: false,
//   },
// ];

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
  // const [todos, setTodos] = useState(InitialTodos);

  return (
    <ThemeProvider theme={theme}>
      <TodosContextProvider>
        <ToastProvider>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              height: "100vh",
              direction: "rtl",
            }}
          >
            <TodoList />
          </div>
        </ToastProvider>
      </TodosContextProvider>
    </ThemeProvider>
  );
}

export default App;
