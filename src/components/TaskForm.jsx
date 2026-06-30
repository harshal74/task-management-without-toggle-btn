import { useState } from "react";

function TaskForm({ users, onAddTask }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [assignee, setAssignee] = useState("");
  const [errors, setErrors] = useState({});

  // Simple validation for required fields
  const validate = () => {
    const newErrors = {};

    if (!title.trim()) {
      newErrors.title = "Title is required";
    }

    if (!description.trim()) {
      newErrors.description = "Description is required";
    }

    if (!assignee) {
      newErrors.assignee = "Assignee is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    onAddTask({
      title: title.trim(),
      description: description.trim(),
      assignee: assignee,
      status: "Pending",
    });

    // Reset the form after adding
    setTitle("");
    setDescription("");
    setAssignee("");
    setErrors({});
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <h2>Add Task</h2>

      <div className="form-group">
        <label>Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        {errors.title && <span className="error">{errors.title}</span>}
      </div>

      <div className="form-group">
        <label>Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        {errors.description && (
          <span className="error">{errors.description}</span>
        )}
      </div>

      <div className="form-group">
        <label>Assignee</label>
        <select
          value={assignee}
          onChange={(e) => setAssignee(e.target.value)}
        >
          <option value="">Select an assignee</option>
          {users.map((user) => (
            <option key={user.id} value={user.name}>
              {user.name}
            </option>
          ))}
        </select>
        {errors.assignee && <span className="error">{errors.assignee}</span>}
      </div>

      <div className="form-actions">
        <button type="submit" className="btn-primary">
          Add Task
        </button>
      </div>
    </form>
  );
}

export default TaskForm;
