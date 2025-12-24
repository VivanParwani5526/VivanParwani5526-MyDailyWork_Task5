import React from "react";
import ProjectForm from "./components/ProjectForm";
import ProjectList from "./components/ProjectList";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Project Management Tool</h2>
      <ProjectForm />
      <ProjectList />
    </div>
  );
}

export default App;
