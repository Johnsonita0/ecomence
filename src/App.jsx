import React from "react";
import { BrowserRouter } from "react-router-dom";
import StorePage from "./pages/StorePage.jsx";

function App() {
  return (
    <BrowserRouter>
      <StorePage />
    </BrowserRouter>
  );
}

export default App;
