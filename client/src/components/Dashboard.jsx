import React, { useEffect, useState } from "react";
import axios from "axios";
import { Clock, CheckCircle, AlertCircle } from "lucide-react";

const StatCard = ({ title, value, icon: Icon, color }) => (
  <div className="bg-surface p-6 rounded-xl shadow-sm border border-slate-100">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm text-slate-500 mb-1">{title}</p>
        <h3 className="text-2xl font-bold text-slate-800">{value}</h3>
      </div>
      <div className={`p-3 rounded-lg ${color}`}>
        <Icon size={24} className="text-white" />
      </div>
    </div>
  </div>
);

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalSubjects: 0,
    pendingTasks: 0,
    completedTasks: 0,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [subjectsRes, tasksRes] = await Promise.all([
          axios.get("http://localhost:5001/api/subjects"),
          axios.get("http://localhost:5001/api/tasks"),
        ]);

        const tasks = tasksRes.data;
        const completed = tasks.filter((t) => t.completed).length;
        const pending = tasks.length - completed;

        setStats({
          totalSubjects: subjectsRes.data.length,
          pendingTasks: pending,
          completedTasks: completed,
        });
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-800">Dashboard</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          title="Active Subjects"
          value={stats.totalSubjects}
          icon={Clock}
          color="bg-blue-500"
        />
        <StatCard
          title="Pending Tasks"
          value={stats.pendingTasks}
          icon={AlertCircle}
          color="bg-orange-500"
        />
        <StatCard
          title="Completed Tasks"
          value={stats.completedTasks}
          icon={CheckCircle}
          color="bg-green-500"
        />
      </div>

      {/* Recent Activity or Upcoming Tasks could go here */}
      <div className="bg-surface p-6 rounded-xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-semibold mb-4">Welcome back!</h3>
        <p className="text-slate-600">
          You have {stats.pendingTasks} tasks pending. Check your schedule to
          stay on track.
        </p>
      </div>
    </div>
  );
};

export default Dashboard;
