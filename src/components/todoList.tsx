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

// dialog import
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";

// others
import { v4 as uuidv4 } from "uuid";
import { useTodos } from "../contexts/todoContext";
import useToast from "../contexts/toastContext";
import { useState, useEffect, useMemo } from "react";
// import todoReducer from "../reducers/todoReducer";

export default function TodoList() {
  // const { todos, setTodos } = useContext(TodosContext);
  const { state, dispatch } = useTodos();
  const { showHideToast } = useToast();
  const [titleInput, setTitleInput] = useState("");
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showUpdateDialog, setShowUpdateDialog] = useState(false);
  const [dialogTodo, setDialogTodo] = useState<{
    id: string;
    title: string;
    details: string;
    isCompleted: boolean;
  } | null>(null);
  const [displayedTodosType, setDisplayedTodosType] = useState<
    "all" | "completed" | "notCompleted"
  >("all");

  //   filteration arrays
  const completedTodos = useMemo(() => {
    return state.todos.filter((todo) => todo.isCompleted);
  }, [state]);

  const notCompletedTodos = useMemo(() => {
    return state.todos.filter((todo) => !todo.isCompleted);
  }, [state]);

  let todosToBeRendered = state.todos;
  if (displayedTodosType === "completed") {
    todosToBeRendered = completedTodos;
  } else if (displayedTodosType === "notCompleted") {
    todosToBeRendered = notCompletedTodos;
  }

  useEffect(() => {
    dispatch({ type: "Get_TODOS", payload: {} });
  }, [dispatch]);

  function changeDisplayedType(
    _event: React.MouseEvent<HTMLElement>,
    newType: "all" | "completed" | "notCompleted",
  ) {
    if (newType !== null) {
      setDisplayedTodosType(newType);
    }
  }
  // handlers
  function handleAddClick() {
    if (!titleInput.trim()) {
      return;
    }

    dispatch({
      type: "ADD_TODO",
      payload: {
        todo: {
          id: uuidv4(),
          title: titleInput.trim(),
          details: "",
          isCompleted: false,
        },
      },
    });
    setTitleInput("");
    showHideToast("تم إضافة المهمة بنجاح");
  }

  function handleDeleteClose() {
    setShowDeleteDialog(false);
  }

  function handleDeleteConfirn() {
    if (!dialogTodo) return;

    dispatch({ type: "DELETE_TODO", payload: { todo: dialogTodo } });
    setShowDeleteDialog(false);
    showHideToast("تم حذف المهمة بنجاح");
  }

  function openDeleteDialog(todo: {
    id: string;
    title: string;
    details: string;
    isCompleted: boolean;
  }) {
    setDialogTodo(todo);
    setShowDeleteDialog(true);
  }

  function openUpdateDialog(todo: {
    id: string;
    title: string;
    details: string;
    isCompleted: boolean;
  }) {
    setDialogTodo(todo);
    setShowUpdateDialog(true);
  }

  function handleUpdateClose() {
    setShowUpdateDialog(false);
  }

  function handleUpdateConfirm() {
    if (!dialogTodo) return;
    dispatch({ type: "UPDATE_TODO", payload: { todo: dialogTodo } });
    setShowUpdateDialog(false);
    showHideToast("تم تعديل المهمة بنجاح");
  }

  const todosJsx = todosToBeRendered.map((todo) => (
    <Todo
      key={todo.id}
      todo={todo}
      openDeleteDialog={openDeleteDialog}
      openUpdateDialog={openUpdateDialog}
    />
  ));

  return (
    <>
      {/* delete dialog */}
      <Dialog
        style={{ direction: "rtl" }}
        onClose={handleDeleteClose}
        open={showDeleteDialog}
        // aria-labelledby="alert-dialog-title"
        // aria-describedby="alert-dialog-description"
        // role="alertdialog"
      >
        <DialogTitle id="alert-dialog-title">
          هل انت متأكد من حذف هذه المهمة؟
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            لا يمكن التراجع عن هذا الإجراء. هل تريد المتابعة؟
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button autoFocus onClick={handleDeleteClose}>
            إلغاء
          </Button>
          <Button onClick={handleDeleteConfirn}>تأكيد</Button>
        </DialogActions>
      </Dialog>
      {/*=== delete dialog ===*/}

      {/* update dialog */}
      <Dialog
        style={{ direction: "rtl" }}
        open={showUpdateDialog}
        onClose={handleUpdateClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        role="alertdialog"
      >
        <DialogTitle id="alert-dialog-title">تعديل المهمة</DialogTitle>
        <DialogContent>
          <TextField
            value={dialogTodo?.title}
            onChange={(e) =>
              setDialogTodo((prev) =>
                prev ? { ...prev, title: e.target.value } : prev,
              )
            }
            autoFocus
            margin="dense"
            id="name"
            label="عنوان المهمة"
            fullWidth
            variant="standard"
          />
          <TextField
            value={dialogTodo?.details}
            onChange={(e) =>
              setDialogTodo((prev) =>
                prev ? { ...prev, details: e.target.value } : prev,
              )
            }
            autoFocus
            margin="dense"
            id="name"
            label="التفاصيل"
            fullWidth
            variant="standard"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleUpdateClose}>إلغاء</Button>
          <Button
            type="submit"
            form="subscription-form"
            onClick={handleUpdateConfirm}
          >
            تأكيد
          </Button>
        </DialogActions>
      </Dialog>
      {/*=== update dialog ===*/}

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
    </>
  );
}
