"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/store/store";
import { logout } from "@/store/slices/authSlice";
import TaskForm from "@/components/TaskForm";
import TaskList from "@/components/TaskList";
import useTasks from "@/hooks/useTasks";

export default function TasksPage() {
  const router = useRouter();
  const dispatch = useDispatch();

  const tasks = useSelector((state: RootState) => state.tasks.list);
  const user = useSelector((state: RootState) => state.auth.user);

  const [editTask, setEditTask] = useState<any>(null);

  // FILTER
  const [filter, setFilter] = useState<"all" | "pending" | "completed">("all");

  // PAGINATION
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 3;

  const { getAllTasks, toggleTaskStatus, deleteTaskById } = useTasks();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/");
      return;
    }

    getAllTasks();
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    dispatch(logout());
    router.push("/");
  };

  // FILTER LOGIC
  const filteredTasks = tasks.filter((task) => {
    if (filter === "pending") return task.status === "pending";
    if (filter === "completed") return task.status === "completed";
    return true;
  });

  // PAGINATION LOGIC
  const totalPages = Math.ceil(filteredTasks.length / ITEMS_PER_PAGE);

  const paginatedTasks = filteredTasks.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  // page reset on filter change
  useEffect(() => {
    setCurrentPage(1);
  }, [filter]);

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Header */}
      <header className="flex justify-between items-center px-6 py-4 bg-white shadow">
        <h1 className="text-xl font-bold text-gray-800">
          Task Manager
        </h1>

        <div className="flex items-center gap-4">
          <span className="text-gray-600">
            👤 {user?.name || "User"}
          </span>

          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Main */}
      <div className="max-w-6xl mx-auto mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 px-4">

        {/* LEFT */}
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-lg font-semibold mb-4">
            ➕ Create Task
          </h2>

          <TaskForm
            editTask={editTask}
            setEditTask={setEditTask}
          />
        </div>

        {/* RIGHT */}
        <div className="bg-white p-6 rounded shadow">

          {/* Title + Filter */}
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">
              📋 Your Tasks
            </h2>

            <div className="flex gap-2 text-xs">
              <button
                onClick={() => setFilter("all")}
                className={`px-2 py-1 rounded ${
                  filter === "all" ? "bg-black text-white" : "bg-gray-200"
                }`}
              >
                All
              </button>

              <button
                onClick={() => setFilter("pending")}
                className={`px-2 py-1 rounded ${
                  filter === "pending"
                    ? "bg-yellow-500 text-white"
                    : "bg-gray-200"
                }`}
              >
                Pending
              </button>

              <button
                onClick={() => setFilter("completed")}
                className={`px-2 py-1 rounded ${
                  filter === "completed"
                    ? "bg-green-500 text-white"
                    : "bg-gray-200"
                }`}
              >
                Completed
              </button>
            </div>
          </div>

          {/* Tasks */}
          {paginatedTasks.length === 0 ? (
            <p className="text-gray-500 text-sm">
              No tasks found 
            </p>
          ) : (
            <TaskList
              tasks={paginatedTasks}
              onToggle={(task, index) =>
                toggleTaskStatus(task._id, index)
              }
              onDelete={(task, index) =>
                deleteTaskById(task._id, index)
              }
              onEdit={(task) => setEditTask(task)}
            />
          )}

          {/* PAGINATION UI */}
          {totalPages > 1 && (
            <div className="flex justify-end items-center gap-3 mt-4">

              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((prev) => prev - 1)}
                className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
              >
                Prev
              </button>

              <span className="text-sm">
                Page {currentPage} of {totalPages}
              </span>

              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((prev) => prev + 1)}
                className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
              >
                Next
              </button>

            </div>
          )}

        </div>
      </div>
    </div>
  );
}