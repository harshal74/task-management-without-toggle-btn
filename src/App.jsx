import { useState, useEffect } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import SearchBar from "./components/SearchBar";
import FilterBar from "./components/FilterBar";
import EditTaskModal from "./components/EditTaskModal";
import { fetchUsers } from "./services/api";
import "./App.css";

function App() {
  // Task list state
  const [tasks, setTasks] = useState([]);

  // Users fetched from the API (used in the assignee dropdown)
  const [users, setUsers] = useState([]);

  // Loading and error states for the API call
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState("");

  // Search and filter state
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  // The task currently being edited (null when adding a new task)
  const [editingTask, setEditingTask] = useState(null);

  // Load tasks from localStorage when the app first loads
  useEffect(() => {
    const savedTasks = localStorage.getItem("tasks");
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);

  // Fetch users once when the app loads
  useEffect(() => {
    const getUsers = async () => {
      try {
        const data = await fetchUsers();
        setUsers(data);
        setApiError("");
      } catch (error) {
        console.error("Failed to fetch users:", error);
        setApiError("Failed to load users. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    getUsers();
  }, []);

  // Save tasks to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Add a new task
  const handleAddTask = (taskData) => {
    const newTask = {
      ...taskData,
      id: Date.now(),
    };
    setTasks([newTask, ...tasks]);
  };

  // Update an existing task
  const handleUpdateTask = (updatedTask) => {
    const updatedTasks = tasks.map((task) =>
      task.id === updatedTask.id ? updatedTask : task
    );
    setTasks(updatedTasks);
    setEditingTask(null);
  };

  // Delete a task by id
  const handleDeleteTask = (id) => {
    const filteredTasks = tasks.filter((task) => task.id !== id);
    setTasks(filteredTasks);
  };

  // Toggle a task between Pending and Completed
  const handleToggleComplete = (id) => {
    const updatedTasks = tasks.map((task) => {
      if (task.id === id) {
        return {
          ...task,
          status: task.status === "Pending" ? "Completed" : "Pending",
        };
      }
      return task;
    });
    setTasks(updatedTasks);
  };

  // Set the task to be edited
  const handleEdit = (task) => {
    setEditingTask(task);
  };

  // Cancel editing
  const handleCancelEdit = () => {
    setEditingTask(null);
  };

  // Filter tasks based on search text and selected filter
  const getVisibleTasks = () => {
    let visibleTasks = tasks;

    // Apply search filter (by title or description)
    if (search.trim() !== "") {
      const searchText = search.toLowerCase();
      visibleTasks = visibleTasks.filter(
        (task) =>
          task.title.toLowerCase().includes(searchText) ||
          task.description.toLowerCase().includes(searchText)
      );
    }

    // Apply status filter
    if (filter !== "All") {
      visibleTasks = visibleTasks.filter(
        (task) => task.status === filter
      );
    }

    return visibleTasks;
  };

  const visibleTasks = getVisibleTasks();

  return (
    <div className="app">
      <header className="app-header">
        <h1>Task Manager</h1>
      </header>

      <main className="app-main">
        {/* Show loading message while fetching users */}
        {loading && <p className="info-message">Loading users...</p>}

        {/* Show error message if the API call failed */}
        {apiError && <p className="error-message">{apiError}</p>}

        {/* Only show the form once users are loaded */}
        {!loading && !apiError && (
          <TaskForm
            users={users}
            onAddTask={handleAddTask}
          />
        )}

        {/* Show the edit modal when a task is being edited */}
        {editingTask && (
          <EditTaskModal
            users={users}
            editingTask={editingTask}
            onUpdateTask={handleUpdateTask}
            onClose={handleCancelEdit}
          />
        )}

        <div className="controls">
          <SearchBar search={search} onSearchChange={(e) => setSearch(e.target.value)} />
          <FilterBar filter={filter} onFilterChange={(e) => setFilter(e.target.value)} />
        </div>

        {/* Show a message if the search returned nothing */}
        {tasks.length > 0 && visibleTasks.length === 0 && (
          <p className="empty-message">No tasks match your search.</p>
        )}

        <TaskList
          tasks={visibleTasks}
          onToggleComplete={handleToggleComplete}
          onEdit={handleEdit}
          onDelete={handleDeleteTask}
        />
      </main>
    </div>
  );
}

export default App;
