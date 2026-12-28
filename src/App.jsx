import { useState, useEffect } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'



function App() {
  const [task, setTask] = useState(() => {
  const savedTasks = localStorage.getItem("tasks");

  return savedTasks
    ? JSON.parse(savedTasks)
    : [
        {
          id: 1,
          title: "Study React",
          completed: false
        }
      ];
});

  const [input, setInput] = useState("")
  
  function toggleTask(id) {
  setTask(task.map((t) => {
    if (t.id === id) {
      return {
        ...t,
        completed: !t.completed
      };
    }
    return t;
    function deleteTask(id) {
  setTask(task.filter((t) => t.id !== id));
}

  }));
}

useEffect(() => {
  localStorage.setItem("tasks", JSON.stringify(task));
}, [task]);


  return (
    <div>

      <h1>Personal Task tracker</h1>

      <h3>Within this website you can edit and record tasks.</h3>

      <ul>
  {task.map((task) => (
    <li key={task.id}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleTask(task.id)}
      />

      {task.title}

      <button onClick={() => deleteTask(task.id)}>
        Delete
      </button>
    </li>
  ))}
</ul>
      <input
        type="text"
        value={input}
        onChange={(event) => setInput(event.target.value)}
      />
      <button onClick={() => {
        if (input.trim() !== "")
        {
          const newTask = {
          id: crypto.randomUUID(),
          title: input,
          completed: false
        };
          setTask([...task, newTask]);
          setInput("");
        }
      }}>
      Add task
    </button>

    </div>
  )
}

export default App
