import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import * as ToastPrimitive from "@radix-ui/react-toast";
import { X } from "lucide-react";

type ToastItem = { id: number; message: string; description?: string };
type ToastContextValue = { notify: (message: string, description?: string) => void };
const ToastContext = createContext<ToastContextValue | null>(null);
let nextId = 0;

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const notify = useCallback((message: string, description?: string) => {
    const item = { id: ++nextId, message, description };
    setItems((current) => [...current.slice(-2), item]);
  }, []);
  const dismiss = (id: number) => setItems((current) => current.filter((item) => item.id !== id));

  return (
    <ToastPrimitive.Provider swipeDirection="right" duration={3200}>
      <ToastContext.Provider value={{ notify }}>
        {children}
        {items.map((item) => (
          <ToastPrimitive.Root className="app-toast" key={item.id} onOpenChange={(open) => !open && dismiss(item.id)}>
            <div className="app-toast-copy"><ToastPrimitive.Title className="app-toast-title">{item.message}</ToastPrimitive.Title>{item.description && <ToastPrimitive.Description className="app-toast-description">{item.description}</ToastPrimitive.Description>}</div>
            <ToastPrimitive.Close className="app-toast-close" aria-label="Dismiss notification"><X size={16} /></ToastPrimitive.Close>
          </ToastPrimitive.Root>
        ))}
        <ToastPrimitive.Viewport className="toast-viewport" />
      </ToastContext.Provider>
    </ToastPrimitive.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error("useToast must be used inside ToastProvider");
  return context;
}
