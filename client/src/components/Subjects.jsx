import React, { useEffect, useState } from "react";
import axios from "axios";
import { Plus, Trash2 } from "lucide-react";

const Subjects = () => {
  const [subjects, setSubjects] = useState([]);
  const [newSubject, setNewSubject] = useState("");

  useEffect(() => {
    fetchSubjects();
  }, []);

  const fetchSubjects = async () => {
    try {
      const res = await axios.get("http://localhost:5001/api/subjects");
      setSubjects(res.data);
    } catch (error) {
      console.error("Error fetching subjects:", error);
    }
  };

  const addSubject = async (e) => {
    e.preventDefault();
    if (!newSubject.trim()) return;
    try {
      const response = await axios.post("http://localhost:5001/api/subjects", {
        name: newSubject.trim(),
      });
      console.log("Subject added:", response.data);
      setNewSubject("");
      fetchSubjects();
    } catch (error) {
      console.error("Error adding subject:", error);
      alert(
        error.response?.data?.error ||
          "Failed to add subject. Please check if the subject already exists or the server is running."
      );
    }
  };

  const deleteSubject = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await axios.delete(`http://localhost:5001/api/subjects/${id}`);
      fetchSubjects();
    } catch (error) {
      console.error("Error deleting subject:", error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-800">Subjects</h2>
      </div>

      <form
        onSubmit={addSubject}
        className="flex gap-4 bg-surface p-4 rounded-xl shadow-sm"
      >
        <input
          type="text"
          value={newSubject}
          onChange={(e) => setNewSubject(e.target.value)}
          placeholder="Enter subject name..."
          className="flex-1 px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
        />
        <button
          type="submit"
          className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors flex items-center gap-2"
        >
          <Plus size={20} /> Add Subject
        </button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {subjects.map((subject) => (
          <div
            key={subject.id}
            className="bg-surface p-6 rounded-xl shadow-md border border-slate-200 hover:shadow-xl transition-all duration-300"
          >
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-bold text-slate-900">
                {subject.name}
              </h3>
              <button
                onClick={() => deleteSubject(subject.id)}
                className="text-slate-400 hover:text-red-500 transition-colors p-1"
                title="Delete Subject"
              >
                <Trash2 size={18} />
              </button>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between text-sm font-medium text-slate-600">
                <span>Progress</span>
                <span>0%</span>
              </div>
              <div className="h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-50">
                <div
                  className="h-full bg-primary transition-all duration-500"
                  style={{ width: "0%" }}
                ></div>
              </div>
              <div className="flex justify-between items-center pt-2">
                <span className="text-xs text-slate-400">0 tasks today</span>
                <span className="text-xs font-semibold text-primary px-2 py-1 bg-primary/10 rounded">
                  Active
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Subjects;
