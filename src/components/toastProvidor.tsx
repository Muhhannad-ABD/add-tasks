import { useState } from "react";
import {ToastContext} from "../contexts/toastContext";
import SnackeBar from "./snakeBar";

function ToastProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");

  function showHideToast(message: string) {
    setOpen(true);
    setMessage(message);
    setTimeout(() => {
      setOpen(false);
    }, 2000);
  }

  return (
    <ToastContext.Provider value={{ showHideToast }}>
      <SnackeBar open={open} message={message} />

      {children}
    </ToastContext.Provider>
  );
}

export default ToastProvider;