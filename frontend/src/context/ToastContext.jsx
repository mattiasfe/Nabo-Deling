import { createContext, useContext, useState, useCallback } from "react";

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toast, setToast] = useState("");

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3500);
  }, []);

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      <div style={{
        position: "fixed",
        bottom: "2rem",
        left: "50%",
        transform: toast ? "translateX(-50%) translateY(0)" : "translateX(-50%) translateY(120px)",
        background: "#2D5A27",
        color: "white",
        padding: "14px 24px",
        borderRadius: "100px",
        fontSize: 14,
        fontWeight: 500,
        zIndex: 9999,
        transition: "transform 0.35s cubic-bezier(0.34,1.56,0.64,1)",
        whiteSpace: "nowrap",
        pointerEvents: "none",
      }}>
        {toast}
      </div>
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);
