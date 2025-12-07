import { useState } from "react";
import "./get-task.css";
import { FiTrash2, FiArrowRight } from "react-icons/fi";
import { DisplayTask } from "./displayTask";
import { useNavigate } from "react-router-dom";

export function GetTasks({ tasks, onTaskAdded,userId }) {
  const [openTaskId, setOpenTaskId] = useState(null);
const navigate = useNavigate()
  if (!tasks) return <p>Loading tasks...</p>;
  const backlog = tasks.filter(t => t.progress === "Backlog").slice(0, 3);
  const ongoing = tasks.filter(t => t.progress === "Ongoing").slice(0, 3);
  const completed = tasks.filter(t => t.progress === "Completed").slice(0, 3);

  const handleDelete = async (id) => {
    const ask = confirm("Are you sure?");
    if (!ask) return;

    try {
      const res = await fetch(`http://localhost:8080/api/task/delete/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (res.ok) onTaskAdded();
      else alert(data.message);
    } catch (err) {
      console.error(err);
      alert("Something went wrong!");
    }
  };

  const moveToOngoing = async (id) => {
    const ask = confirm("Are you sure?");
    if (!ask) return;

    try {
      const res = await fetch(`http://localhost:8080/api/task/patch/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ progress:"Ongoing"}),
      });
      const data = await res.json();
      if (res.ok) onTaskAdded();
      else alert(data.message);
    } catch (err) {
      console.error(err);
      alert("Something went wrong!");
    }
  };
  const moveToCompleted=async(id)=>{
    const ask = confirm("Are you sure?");
    if (!ask) return;

    try {
      const res = await fetch(`http://localhost:8080/api/task/patch/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ progress:"Completed"}),
      });
      const data = await res.json();
      if (res.ok) onTaskAdded();
      else alert(data.message);
    } catch (err) {
      console.error(err);
      alert("Something went wrong!");
    }
  }

  const handleOpen = (id) => setOpenTaskId(id);
  const handleClose = () => setOpenTaskId(null);

  const renderTask = (task, showArrow = true,updateProgress) => (
    <li key={task._id} className="task-item">
      <FiTrash2 className="t-icon delete" onClick={() => handleDelete(task._id)} />
      <div onClick={() => handleOpen(task._id)} className="task-title">{task.title}</div>
      {showArrow && <FiArrowRight className="t-icon arrow" onClick={() => updateProgress(task._id)} />}
      {openTaskId === task._id && <DisplayTask id={task._id} onClose={handleClose} onTaskUpdated={onTaskAdded} />}
    </li>
  );

  return (
    <div className="get-wrapper">
      {/* BACKLOG */}
      <div className="task-column">
        <h3>Backlog</h3>
        <ul>{backlog.length === 0 ? "No tasks" : backlog.map(t => renderTask(t,true,moveToOngoing))}</ul>
        <button className="view-btn" onClick={()=> navigate(`/ViewAll/backlog/${userId}`)} >View All</button>
      </div>

      {/* ONGOING */}
      <div className="task-column">
        <h3>Ongoing</h3>
        <ul>{ongoing.length === 0 ? "No tasks" : ongoing.map(t => renderTask(t,true,moveToCompleted))}</ul>
        <button className="view-btn" onClick={()=> navigate(`/ViewAll/ongoing/${userId}`)} >View All</button>
      </div>

      {/* COMPLETED */}
      <div className="task-column">
        <h3>Completed</h3>
        <ul>{completed.length === 0 ? "No tasks" : completed.map(t => renderTask(t, false))}</ul>
        <button className="view-btn" onClick={()=> navigate(`/ViewAll/completed/${userId}`)}>View All</button>
      </div>
    </div>
  );
}