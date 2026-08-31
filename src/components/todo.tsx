import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
// import { useContext } from "react";
// import { TodosContext } from "../contexts/todoContext";
import useToast from "../contexts/toastContext";
import { useTodos } from "../contexts/todoContext";

// icons
import IconButton from "@mui/material/IconButton";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import CheckIcon from "@mui/icons-material/Check";
import ModeEditOutlineOutlinedIcon from "@mui/icons-material/ModeEditOutlineOutlined";

export default function Todo({
  todo,
  openDeleteDialog,
  openUpdateDialog,
}: {
  todo: { id: string; title: string; details: string; isCompleted: boolean };
  openDeleteDialog: (todo: {
    id: string;
    title: string;
    details: string;
    isCompleted: boolean;
  }) => void;
  openUpdateDialog: (todo: {
    id: string;
    title: string;
    details: string;
    isCompleted: boolean;
  }) => void;
}) {
  // const { todos, setTodos } = useContext(TodosContext);
  const { showHideToast } = useToast();
  const { dispatch } = useTodos();
  // const [updatedTodo, setUpdatedTodo] = useState({
  //   title: todo.title,
  //   details: todo.details,
  // });

  //   event handlers
  function handleCheckClick() {
    dispatch({
      type: "toggledCompleted",
      payload: {
        id: todo.id,
      },
    });
    showHideToast("تم تحديث المهمة بنجاح");
  }

  function handleDeleteClick() {
    openDeleteDialog(todo);
  }
  function handleUpdateClick() {
    openUpdateDialog(todo);
  }

  //  === event handlers ===

  return (
    <>
      <Card
        className="todoCard"
        sx={{
          minWidth: 275,
          background: "#283593",
          color: "white",
          marginTop: 5,
        }}
      >
        <CardContent>
          <Grid container spacing={2}>
            <Grid size={8}>
              <Typography
                variant="h5"
                sx={{
                  textAlign: "right",
                  textDecoration: todo.isCompleted ? "line-through" : "none",
                }}
              >
                {todo.title}
              </Typography>
              <Typography
                variant="h6"
                sx={{ paddingTop: 1, textAlign: "right", fontWeight: "300" }}
              >
                {todo.details}
              </Typography>
            </Grid>

            {/* Action Buttons */}
            <Grid
              size={4}
              sx={{
                display: "flex",
                justifyContent: "space-around",
                alignItems: "center",
              }}
            >
              {/* check icon button */}
              <IconButton
                onClick={handleCheckClick}
                className="iconButton"
                aria-label="delete"
                style={{
                  color: todo.isCompleted ? "white" : "#8bc34a",
                  background: todo.isCompleted ? "#8bc34a" : "white",
                  border: "solid #8bc34a 3px",
                }}
              >
                <CheckIcon />
              </IconButton>
              {/*=== check icon button ===*/}

              {/* update button */}
              <IconButton
                onClick={handleUpdateClick}
                className="iconButton"
                aria-label="delete"
                style={{
                  color: "#1769aa",
                  background: "white",
                  border: "solid #1769aa 3px",
                }}
              >
                <ModeEditOutlineOutlinedIcon />
              </IconButton>
              {/*=== update button ===*/}

              {/* delete button */}
              <IconButton
                onClick={handleDeleteClick}
                className="iconButton"
                aria-label="delete"
                style={{
                  color: "#b23c17",
                  background: "white",
                  border: "solid #b23c17 3px",
                }}
              >
                <DeleteOutlineOutlinedIcon />
              </IconButton>
              {/*=== delete button ===*/}
            </Grid>
            {/* === action buttons === */}
          </Grid>
        </CardContent>
      </Card>
    </>
  );
}
