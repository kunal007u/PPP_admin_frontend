import { Provider } from "react-redux";
import store from "./store/store";
import { Suspense } from "react";
import Spinner from "./layout/Spinner";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { ThemeProvider } from "@mui/material/styles";
import portalTheme from "./theme/App.theme";
import AppRouting from "./routes/AppRouting";

function App() {
  return (
    <Provider store={store}>
      <Suspense fallback={<Spinner />}>
        <ToastContainer limit={3} className="toaster" hideProgressBar={true} />
        <ThemeProvider theme={portalTheme}>
          <AppRouting />
        </ThemeProvider>
      </Suspense>
    </Provider>
  );
}

export default App;
