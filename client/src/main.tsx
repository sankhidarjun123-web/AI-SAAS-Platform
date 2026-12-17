import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { ClerkProvider } from "@clerk/clerk-react";
import { createRoot } from "react-dom/client";
import { AuthProvider } from "./context/AuthContext";
import { DashboardProvider } from "./context/DashboardContext";
import "./index.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import App from "./App";
import { store } from "./store/store";

const publishKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

createRoot(document.getElementById("root")!).render(
  <Provider store={store}>
    <BrowserRouter>
      <ClerkProvider publishableKey={publishKey}
        appearance={{
          cssLayerName: "clerk",

          variables: {
            colorPrimary: "#e9aa18",
            colorForeground: "#0f172a",
            colorBackground: "#ffffff",
          },
        }}
      >
        <AuthProvider>
          <DashboardProvider>
            <App />
          </DashboardProvider>
        </AuthProvider>
      </ClerkProvider>
    </BrowserRouter>
  </Provider>
);
