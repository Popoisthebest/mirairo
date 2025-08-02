import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Menu from "./components/Menu";
import Home from "./pages/Home";
import Activity from "./pages/Activity";
import Recruit from "./pages/Recruit";
import Square from "./pages/Square";
import Token from "./pages/Token";
import Ranking from "./pages/Ranking";
import Store from "./pages/Store";
import PaperDetailPage from "./pages/PaperDetailPage";
import "./App.css";

function App() {
  return (
    <Router>
      <Header />
      <Menu />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/activity" element={<Activity />} />
        <Route path="/recruit" element={<Recruit />} />
        <Route path="/square" element={<Square />} />
        <Route path="/token" element={<Token />} />
        <Route path="/ranking" element={<Ranking />} />
        <Route path="/store" element={<Store />} />
        <Route path="/store/:paperId" element={<PaperDetailPage />} />
      </Routes>
    </Router>
  );
}

export default App;
