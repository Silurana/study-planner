import React, { useEffect, useState } from "react";
import axios from "axios";
import { Plus, Check, Trash2, Calendar as CalendarIcon } from "lucide-react";

const Schedule = () => {
  const [tasks, setTasks] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [newTask, setNewTask] = useState({
    title: "",
    date: new Date().toISOString().split("T")[0],
    SubjectId: "",
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [tasksRes, subjectsRes] = await Promise.all([
        axios.get("http://localhost:5001/api/tasks"),
        axios.get("http://localhost:5001/api/subjects"),
      ]);
      setTasks(tasksRes.data);
      setSubjects(subjectsRes.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const addTask = async (e) => {
    e.preventDefault();
    if (!newTask.title.trim()) return;
    try {
      const response = await axios.post(
        "http://localhost:5001/api/tasks",
        newTask
      );
      console.log("Task added:", response.data);
      setNewTask({ ...newTask, title: "" });
      fetchData();
    } catch (error) {
      console.error("Error adding task:", error);
      alert(
        error.response?.data?.error ||
          "Failed to add task. Please check server connection."
      );
    }
  };

  const toggleTask = async (task) => {
    try {
      await axios.put(`http://localhost:5001/api/tasks/${task.id}`, {
        completed: !task.completed,
      });
      fetchData();
    } catch (error) {
      console.error("Error updating task:", error);
    }
  };

  const deleteTask = async (id) => {
    if (!window.confirm("Delete this task?")) return;
    try {
      await axios.delete(`http://localhost:5001/api/tasks/${id}`);
      fetchData();
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-900">Schedule</h2>
      </div>

      <form
        onSubmit={addTask}
        className="bg-surface p-6 rounded-xl shadow-md border border-slate-200 space-y-4"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Task title..."
            value={newTask.title}
            onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
            className="px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 bg-white text-slate-900"
            required
          />
          <input
            type="date"
            value={newTask.date}
            onChange={(e) => setNewTask({ ...newTask, date: e.target.value })}
            className="px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 bg-white text-slate-900"
            required
          />
          <select
            value={newTask.SubjectId}
            onChange={(e) =>
              setNewTask({ ...newTask, SubjectId: e.target.value })
            }
            className="px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 bg-white text-slate-900"
          >
            <option value="">Select Subject (Optional)</option>
            {subjects.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </div>
        <button
          type="submit"
          className="w-full md:w-auto bg-primary text-white px-8 py-2.5 rounded-lg hover:bg-blue-600 transition-all shadow-lg hover:shadow-primary/30 flex items-center justify-center gap-2 font-semibold"
        >
          <Plus size={20} /> Add Task
        </button>
      </form>

      <div className="space-y-4">
        {tasks.map((task) => (
          <div
            key={task.id}
            className={`flex items-center justify-between p-5 rounded-xl border transition-all duration-200 ${
              task.completed
                ? "bg-slate-50 border-slate-200 opacity-75 shadow-inner"
                : "bg-surface border-slate-200 shadow-md hover:shadow-lg hover:-translate-y-0.5"
            }`}
          >
            <div className="flex items-center gap-5">
              <button
                onClick={() => toggleTask(task)}
                className={`p-2.5 rounded-full transition-all ${
                  task.completed
                    ? "bg-green-100 text-green-600 ring-2 ring-green-50"
                    : "bg-slate-100 text-slate-400 hover:bg-slate-200 ring-2 ring-slate-50"
                }`}
              >
                <Check size={20} />
              </button>
              <div>
                <h4
                  className={`text-lg font-semibold ${
                    task.completed
                      ? "line-through text-slate-400"
                      : "text-slate-900"
                  }`}
                >
                  {task.title}
                </h4>
                <div className="flex items-center gap-4 text-sm text-slate-500 mt-1.5 font-medium">
                  <span className="flex items-center gap-1.5 bg-slate-100 px-2 py-0.5 rounded">
                    <CalendarIcon size={14} /> {task.date}
                  </span>
                  {task.Subject && (
                    <span className="bg-primary/10 text-primary px-2.5 py-0.5 rounded-full text-xs font-bold border border-primary/20">
                      {task.Subject.name}
                    </span>
                  )}
                </div>
              </div>
            </div>
            <button
              onClick={() => deleteTask(task.id)}
              className="text-slate-300 hover:text-red-500 transition-colors p-2 hover:bg-red-50 rounded-lg"
              title="Delete Task"
            >
              <Trash2 size={20} />
            </button>
          </div>
        ))}
        {tasks.length === 0 && (
          <div className="text-center py-20 bg-slate-50/50 rounded-2xl border-2 border-dashed border-slate-200">
            <div className="text-slate-400 text-lg font-medium">
              No tasks scheduled.
            </div>
            <div className="text-slate-300 text-sm mt-1">
              Add one above to get started!
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Schedule;
