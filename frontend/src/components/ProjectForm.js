import React, { useState } from "react";

function ProjectForm() {
  const [data, setData] = useState({
    projectName: "",
    task: "",
    deadline: ""
  });

  const submitHandler = async (e) => {
    e.preventDefault();
    await fetch("http://localhost:5000/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    alert("Project Added");
  };

  return (
    <form onSubmit={submitHandler}>
      <input placeholder="Project Name" onChange={e => setData({...data, projectName: e.target.value})} />
      <input placeholder="Task" onChange={e => setData({...data, task: e.target.value})} />
      <input type="date" onChange={e => setData({...data, deadline: e.target.value})} />
      <button>Add</button>
    </form>
  );
}

export default ProjectForm;
