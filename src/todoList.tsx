import Container from "@mui/material/Container";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
// import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";

// components
import Todo from "./todo";

// others
import { v4 as uuidv4 } from "uuid";
import { TodosContext } from "./contexts/todoContext";
import { useContext, useState, useEffect } from "react";

export default function TodoList() {
  const { todos, setTodos } = useContext(TodosContext);
  const [titleInput, setTitleInput] = useState("");
  const [displayedTodosType, setDisplayedTodosType] = useState<
    "all" | "completed" | "notCompleted"
  >("all");

  //   filteration arrays
  const completedTodos = todos.filter((todo) => todo.isCompleted);
  const notCompletedTodos = todos.filter((todo) => !todo.isCompleted);
  let todosToBeRendered = todos;
  if (displayedTodosType === "completed") {
    todosToBeRendered = completedTodos;
  } else if (displayedTodosType === "notCompleted") {
    todosToBeRendered = notCompletedTodos;
  }

  const todosJsx = todosToBeRendered.map((todo) => (
    <Todo key={todo.id} todo={todo} />
  ));

  useEffect(() => {
    const storedTodos = localStorage.getItem("todos");
    if (storedTodos) {
      setTodos(JSON.parse(storedTodos));
    }
  }, []);

  function changeDisplayedType(
    event: React.MouseEvent<HTMLElement>,
    newType: "all" | "completed" | "notCompleted",
  ) {
    if (newType !== null) {
      setDisplayedTodosType(newType);
    }
  }

  function handleAddClick() {
    // if (!titleInput.trim()) {
    //   return;
    // }

    const newTodo = {
      id: uuidv4(),
      title: titleInput,
      details: "",
      isCompleted: false,
    };
    setTodos([...todos, newTodo]);
    const updatedTodos = [...todos, newTodo];
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
    // setTodos((prevTodos) => [...prevTodos, newTodo]);
    setTitleInput("");
  }

  return (
    <Container maxWidth="sm">
      <Card sx={{ minWidth: 275, maxHeight: "80vh", overflowY: "auto" }}>
        <CardContent>
          <Typography variant="h4" style={{ fontWeight: "bold" }}>
            مهامي
          </Typography>
          <Divider />

          {/* filter button */}
          <ToggleButtonGroup
            color="primary"
            value={displayedTodosType}
            exclusive
            onChange={changeDisplayedType}
            aria-label="text alignment"
            style={{ direction: "ltr", marginTop: "30px" }}
          >
            <ToggleButton value="notCompleted">غير المنجز</ToggleButton>
            <ToggleButton value="completed">المنجز</ToggleButton>
            <ToggleButton value="all">الكل</ToggleButton>
          </ToggleButtonGroup>
          {/* === filter button === */}

          {/* all todos */}
          {todosJsx}
          {/* === all todos === */}

          {/* input + add Button */}
          <Grid container style={{ marginTop: "20px" }} spacing={2}>
            <Grid
              size={8}
              sx={{
                display: "flex",
                justifyContent: "space-around",
                alignItems: "center",
              }}
            >
              <TextField
                id="outlined-basic"
                label="عنوان المهمة"
                variant="outlined"
                value={titleInput}
                onChange={(event) => setTitleInput(event.target.value)}
                style={{ width: "100%" }}
              />
            </Grid>
            <Grid
              size={4}
              sx={{
                display: "flex",
                justifyContent: "space-around",
                alignItems: "center",
              }}
            >
              <Button
                variant="contained"
                sx={{
                  width: "100%",
                  height: "100%",
                }}
                onClick={handleAddClick}
                disabled={!titleInput.trim()}
              >
                إضافة
              </Button>
            </Grid>
          </Grid>
          {/* === input + add Button === */}
        </CardContent>
      </Card>
    </Container>
  );
}
