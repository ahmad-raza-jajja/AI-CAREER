import React, { useState } from "react";
import axios from "axios";
import CareerForm from "./components/CareerForm";
import Result from "./components/Result";

function App() {
  const [roadmap, setRoadmap] = useState("");

  const getCareerPath = async (data) => {
    try {
      const res = await axios.post("http://localhost:5000/career", data);
      setRoadmap(res.data.roadmap);
    } catch (err) {
      console.error(err);
      alert("Error fetching roadmap!");
    }
  };

  return (
    <div className="App" style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>🚀 AI Career Copilot</h1>
      <CareerForm onSubmit={getCareerPath} />
      <Result roadmap={roadmap} />
    </div>
  );
}

export default App;
