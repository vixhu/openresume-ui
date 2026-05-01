import React from "react";
import ReactDOM from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";
import App from "./App.jsx";
import "./index.css";
import { setupDummyData } from "./setupDummyData.js";

// Auto-setup dummy data with #auto-setup hash
if (window.location.hash === "#auto-setup") {
  setupDummyData();
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
      <Toaster
        position="top-right"
        duration={2000}
        expand={true}
        toastOptions={{
          style: {
            fontFamily: "var(--sans)",
            fontSize: "13px",
            borderRadius: "var(--r)",
          },
          className: "sonner-toast-custom",
        }}
        richColors
        closeButton
      />
    </QueryClientProvider>
  </React.StrictMode>,
);
