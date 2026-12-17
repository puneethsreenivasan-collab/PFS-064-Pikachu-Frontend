import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { BrowserRouter } from "react-router";
import { Provider } from "react-redux";
import Store from "./Redux/Store.jsx";
import UserProvider from "./pages/UserContext.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <StrictMode>
      <Provider  store={Store}>
      <UserProvider >
        <App />
      </UserProvider>
      </Provider>
    </StrictMode>
  </BrowserRouter>,
);
