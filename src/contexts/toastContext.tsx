import { createContext, useContext } from "react";

export const ToastContext = createContext<{
  showHideToast: (message: string) => void;
}>({
  showHideToast: () => {},
});

export const useToast = () => useContext(ToastContext);
export default useToast;
