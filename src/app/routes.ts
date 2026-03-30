import { createBrowserRouter } from "react-router";
import Home from "./pages/Home";
import EngineeringLab from "./pages/EngineeringLab";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Home,
  },
  {
    path: "/lab",
    Component: EngineeringLab,
  },
]);
