import React from "react";
import {BrowserRouter as Router,Routes, Route} from "react-router-dom"
import LoginPage from "./LoginPage/Login";
import MainPage from "./Main/MainPage";
import MenuPage from "./Menu/MenuPage";

function App() {
  return (
  <Router>
    <Routes>
    <Route path="/" element={<MainPage/>}/>
    <Route path="/login" element={<LoginPage/>}/>
    <Route path="/menu" element={<MenuPage/>}/>
    </Routes>
  </Router>
  );
}

export default App;
