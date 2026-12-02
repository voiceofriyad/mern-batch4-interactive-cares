import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import BoardProvider from "./contexts/BoardContext.jsx";
import ListProvider from "./contexts/ListContext.jsx";
import TaskProvider from "./contexts/TaskContext.jsx";
import { router } from "./router/router.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* <App /> */}
    <BoardProvider>
      <ListProvider>
        <TaskProvider>
          <RouterProvider router={router} />
        </TaskProvider>
      </ListProvider>
    </BoardProvider>
  </StrictMode>,
);
