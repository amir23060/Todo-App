import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { FiArrowRight, FiTrash2 } from "react-icons/fi";

import "./view.css";
import { UpdateTask } from "../updateTask";
import { Navbar } from "../../../components/navbar";

export function Ongoing() {
  const [tasks, setTasks] = useState([]);
  const [editingTaskId, setEditingTaskId] = useState(null);
  const { id } = useParams();

  const fetchTasks = async () => {
    try {
      const res = await fetch(`http://localhost:8080/api/task/gettasks/${id}`);
      const data = await res.json();
      if (res.ok) setTasks(data.tasks.filter(t => t.progress === "Ongoing"));
      else alert(data.message);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [id]);

  const handleDelete = async (taskId) => {
    if (!confirm("Are you sure you want to delete this task?")) return;
    try {
      const res = await fetch(`http://localhost:8080/api/task/delete/${taskId}`, { method: "DELETE" });
      const data = await res.json();
      if (res.ok) fetchTasks();
      else alert(data.message);
    } catch (error) {
      console.error(error);
      alert("Something went wrong!");
    }
  };

  const handleMoveToOngoing = async (taskId) => {
    if (!confirm("Move this task to Completed?")) return;
    try {
      const res = await fetch(`http://localhost:8080/api/task/patch/${taskId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ progress: "Completed" }),
      });
      const data = await res.json();
      if (res.ok) fetchTasks();
      else alert(data.message);
    } catch (error) {
      console.error(error);
      alert("Something went wrong!");
    }
  };

  const handleStartEditing = (taskId) => setEditingTaskId(taskId);
  const handleCloseEditing = () => {
    setEditingTaskId(null);
    fetchTasks();
  };

  if (!tasks.length) return <p>Loading tasks...</p>;

  return (
    <>
    <Navbar/>
     <div className="grid-container">
      {tasks.map(task => (
        <div  className={`task-card ${editingTaskId ? "expanded" : ""}`} key={task._id} data-category={task.category}>
          {editingTaskId === task._id ? (
            <UpdateTask task={task} onClose={handleCloseEditing} onTaskUpdated={fetchTasks} />
          ) : (
            <>
              <div><div className="card-header">
                <h3>{task.title}</h3>
                <span>{task.category}</span>
              </div>
              <div className="card-dates">
                <p>Created: {task.createdAt.slice(0, 10)}</p>
                <p>Due: {task.dueAt.slice(0, 10)}</p>
              </div>
              <p className="card-note">{task.note}</p></div>
              <div className="icons" style={{ display: "flex", justifyContent: "space-between", marginTop: "10px" }}>
                <FiTrash2 style={{ color: "red", cursor: "pointer" }} onClick={() => handleDelete(task._id)} />
                <button onClick={() => handleStartEditing(task._id)}>Update</button>
                <FiArrowRight style={{ color: "green", cursor: "pointer" }} onClick={() => handleMoveToOngoing(task._id)} />
              </div>
            </>
          )}
        </div>
      ))}
    </div>
    </>
  );
}