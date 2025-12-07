import { useState, useRef, useEffect } from "react";
import "./post-task.css";

export function PostTasks({ id, onTaskAdded, setShow }) {
  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");
  const [progress, setProgress] = useState("Backlog");
  const [category, setCategory] = useState("Work");
  const [dueAt, setDueAt] = useState(new Date().toISOString().split("T")[0]);

  const containerRef = useRef(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const task = {
        title,
        note,
        progress,
        category,
        dueAt,
        createdAt: Date.now().toString(),
        userId: id,
      };

      const res = await fetch(`http://localhost:8080/api/task`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(task),
      });

      const data = await res.json();
      if (res.ok) {
        alert(data.message);
        onTaskAdded();
        setShow(false);
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    }
  };

  // Detect clicks outside the post container
  useEffect(() => {
    function handleClickOutside(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setShow(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [containerRef, setShow]);

  return (
    <div className="post-overlay">
      <div className="post-container" ref={containerRef}>
        <div className="post-content">
          <form onSubmit={handleSubmit}>
            <div id="post-title">
              <label htmlFor="">Title</label>
              <input
                type="text"
                value={title}
                required
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            <div id="post-dueCategory">
              <div id="post-dueAt">
                <label>Due at</label>
                <input
                  type="date"
                  value={dueAt}
                  required
                  onChange={(e) => setDueAt(e.target.value)}
                />
              </div>
              <div id="post-category">
                <label>Category (optional)</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option>Work</option>
                  <option>School</option>
                  <option>Household</option>
                </select>
              </div>
            </div>
            <div id="post-note">
              <label>Note</label>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
              ></textarea>
            </div>
            <button type="submit">Add task</button>
          </form>
        </div>
      </div>
    </div>
  );
}