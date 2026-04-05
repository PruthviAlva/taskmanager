import React from "react";
import { CssBaseline } from "@mui/material";
import Navbar from "./components/Navbar";
import TaskManager from "./components/TaskManager";

function App() {
  return (
    <>
      <CssBaseline />
      <Navbar />
      <TaskManager />
    </>
  );
}

export default App;