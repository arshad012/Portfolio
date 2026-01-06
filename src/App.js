import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { AppLayout } from "./Layout/AppLayout";

import { Home } from "./pages/Home";
import { Bulkvyapar } from "./pages/Bulkvyapar";
import { StrategySoda } from "./pages/StrategySoda";
import { Reactjs } from "./pages/Reactjs";
import { Javascript } from "./pages/Javascript";
import { NotFoundPage } from "./pages/NotFoundPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    errorElement: <NotFoundPage />,
    children: [
      { index: true, element: <Home /> },
      { path: "bulkvyapar", element: <Bulkvyapar /> },
      { path: "strategysoda", element: <StrategySoda /> },
      { path: "reactjs", element: <Reactjs /> },
      { path: "javascript", element: <Javascript /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
