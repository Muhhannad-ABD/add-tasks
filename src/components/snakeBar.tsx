import * as React from "react";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import Stack from "@mui/material/Stack";

export default function SnakeBar({ open, message }: { open: boolean; message: string }) {

  const action = <React.Fragment></React.Fragment>;

  return (
    <div>

      <Stack sx={{ width: "100%" }} spacing={2}>
      <Snackbar
        open={open}
        autoHideDuration={6000}
        action={action}
      >
          <Alert variant="filled" severity="success">
            {message}
          </Alert>
      </Snackbar>
        </Stack>
    </div>
  );
}
