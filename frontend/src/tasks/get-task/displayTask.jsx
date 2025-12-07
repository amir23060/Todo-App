import { useEffect, useState } from "react";
import { UpdateTask } from "./updateTask";

export function DisplayTask({ id, onClose, onTaskUpdated }) {
    const [task, setTask] = useState(null);
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        const getTask = async () => {
            try {
                const res = await fetch(`http://localhost:8080/api/task/${id}`);
                const data = await res.json();
                if (res.ok) setTask(data);
                else alert(data.message);
            } catch (error) {
                console.error(error);
            }
        };
        getTask();
    }, [id]);

    const handleUpdateClick = () => {
        setIsEditing(true);
    };

    const handleUpdateClose = () => {
        setIsEditing(false);
        onTaskUpdated?.(); // Refresh tasks if needed
    };

    return (
        <div className="taskInfo">
            {task && !isEditing && (
                <div className="taskInfo-inner">
                    <div className="row">
                        <p><strong>Title</strong><br />{task.title}</p>
                        <p><strong>Category</strong><br />{task.category}</p>
                    </div>

                    <p><strong>Note</strong><br />{task.note}</p>

                    <div className="row">
                        <p><strong>Created at</strong><br />{task.createdAt.slice(0, 10)}</p>
                        <p><strong>Due at</strong><br />{task.dueAt.slice(0, 10)}</p>
                    </div>

                    <div className="task-buttons">
                        <button onClick={handleUpdateClick}>Update</button>
                        <button onClick={onClose}>Close</button>
                    </div>
                </div>
            )}

            {task && isEditing && (
                <UpdateTask 
                    task={task} 
                    onClose={handleUpdateClose} 
                    onTaskUpdated={onTaskUpdated}
                />
            )}
        </div>
    );
}