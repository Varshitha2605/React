import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./Components/DashBoard";
import LoginPage from "./Components/Login";

import "./App.css";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route>
            <Route index element={<LoginPage/>}></Route>
            <Route path="/dashboard" element={<Dashboard/>}></Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
