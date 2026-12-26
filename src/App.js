import React from "react";
import { HashRouter, Navigate, Route, Routes } from "react-router-dom";
import "./App.css";
import Resume from "./components/resume/resume";
import EuropassResume from "./components/europass-resume/europass-resume";

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Resume />} />
        <Route path="/europass" element={<EuropassResume />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
