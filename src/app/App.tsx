import { RouterProvider } from "react-router";
import { router } from "./routes";
import { Analytics } from "@vercel/analytics/react";

export default function App() {
  return (
    <div className="dark">
      <RouterProvider router={router} />
      <Analytics />
    </div>
  );
}
