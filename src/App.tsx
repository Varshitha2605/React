import { BrowserRouter, Routes, Route } from "react-router-dom";
import HeaderLayout from "./Layouts/HeaderLayout";
import Dashboard from "./Components/DashBoard";

import "./App.css";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HeaderLayout/>}>
            <Route index element={<Dashboard/>}></Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
