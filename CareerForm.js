import React, { useState } from "react";

function CareerForm({ onSubmit }) {
  const [skills, setSkills] = useState("");
  const [interests, setInterests] = useState("");
  const [goals, setGoals] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ skills, interests, goals });
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Your skills..."
        value={skills}
        onChange={(e) => setSkills(e.target.value)}
      />
      <br />
      <input
        type="text"
        placeholder="Your interests..."
        value={interests}
        onChange={(e) => setInterests(e.target.value)}
      />
      <br />
      <input
        type="text"
        placeholder="Your goals..."
        value={goals}
        onChange={(e) => setGoals(e.target.value)}
      />
      <br />
      <button type="submit">Get Career Roadmap</button>
    </form>
  );
}

export default CareerForm;
