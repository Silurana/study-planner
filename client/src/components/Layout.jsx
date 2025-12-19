import React from "react";
import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, Calendar, BookOpen, Bell } from "lucide-react";

const Layout = ({ children }) => {
  const location = useLocation();

  const navItems = [
    { path: "/", label: "Dashboard", icon: LayoutDashboard },
    { path: "/schedule", label: "Schedule", icon: Calendar },
    { path: "/subjects", label: "Subjects", icon: BookOpen },
  ];

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <aside className="w-64 bg-surface shadow-md hidden md:flex flex-col">
        <div className="p-6">
          <h1 className="text-2xl font-bold text-primary">StudyPlan</h1>
        </div>
        <nav className="flex-1 px-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? "bg-primary/10 text-primary font-medium"
                    : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                <Icon size={20} />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Mobile Header & Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 bg-surface shadow-sm md:hidden flex items-center px-4 justify-between">
          <h1 className="text-xl font-bold text-primary">StudyPlan</h1>
          {/* Mobile menu button could go here */}
        </header>

        <main className="flex-1 overflow-y-auto p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
};

export default Layout;
