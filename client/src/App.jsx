import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./components/Dashboard";
import Schedule from "./components/Schedule";
import Subjects from "./components/Subjects";

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/subjects" element={<Subjects />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
