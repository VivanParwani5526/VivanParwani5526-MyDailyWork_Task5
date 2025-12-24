import React, { useEffect, useState } from "react";

function ProjectList() {
  const [projects, setProjects] = useState([]);

  const fetchProjects = async () => {
    const res = await fetch("http://localhost:5000/api/projects");
    const data = await res.json();
    setProjects(data);
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const markComplete = async (id) => {
    await fetch(`http://localhost:5000/api/projects/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: "Completed" })
    });
    fetchProjects();
  };

  return (
    <ul>
      {projects.map(p => (
        <li key={p._id}>
          <b>{p.projectName}</b> | {p.task} | {p.deadline} | {p.status}
          <button onClick={() => markComplete(p._id)}>Complete</button>
        </li>
      ))}
    </ul>
  );
}

export default ProjectList;
