import { useState } from "react";

export function UpdateTask({ task, onClose,onTaskUpdated }) {
    const [newTask, setNewTask] = useState({
        title: task.title,
        category: task.category,
        note: task.note,
        dueAt: task.dueAt
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const ask = confirm("Are you sure?");
            if (!ask) return;

            const updatedTask = {
                title: newTask.title,
                category: newTask.category,
                note: newTask.note,
                dueAt: newTask.dueAt
            };

            const res = await fetch(`http://localhost:8080/api/task/put/${task._id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(updatedTask)
            });
            const data = await res.json();
            if (res.ok) {
                alert(data.message);
                onClose(); 
                onTaskUpdated
                // Close form and return to DisplayTask
            } else {
                alert(data.message);
            }
        } catch (err) {
            console.error(err);
            alert("Server error");
        }
    };

   return (
  <div className="updateTask">
    <form onSubmit={handleSubmit}>
      <div>
        <label>Title</label>
        <input
          type="text"
          value={newTask.title}
          onChange={e => setNewTask({ ...newTask, title: e.target.value })}
          required
        />
      </div>

      <div>
        <label>Category</label>
        <select
          value={newTask.category}
          onChange={e => setNewTask({ ...newTask, category: e.target.value })}
        >
          <option disabled>Choose one of the following</option>
          <option>Work</option>
          <option>School</option>
          <option>HouseHold</option>
        </select>
      </div>

      <div>
        <label>Due</label>
        <input
          type="date"
          value={newTask.dueAt}
          onChange={e => setNewTask({ ...newTask, dueAt: e.target.value })}
          required
        />
      </div>

      <div>
        <label>Note</label>
        <textarea
          value={newTask.note}
          onChange={e => setNewTask({ ...newTask, note: e.target.value })}
        ></textarea>
      </div>

      <div className="task-buttons">
        <button type="button" onClick={onClose}>Cancel</button>
        <button type="submit">Update</button>
      </div>
    </form>
  </div>
);
}