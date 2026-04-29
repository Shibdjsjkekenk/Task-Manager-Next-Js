"use client";

import { useState, useEffect } from "react";
import useTasks from "@/hooks/useTasks";

export default function TaskForm({
  editTask,
  setEditTask,
}: {
  editTask: any;
  setEditTask: any;
}) {
  const { createTask, updateTaskById } = useTasks();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  // edit mode fill
  useEffect(() => {
    if (editTask) {
      setTitle(editTask.title);
      setDescription(editTask.description);
    }
  }, [editTask]);

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    if (!title) return;

    if (editTask) {
      // UPDATE
      await updateTaskById(editTask._id, { title, description });
      setEditTask(null);
    } else {
      // CREATE
      await createTask({ title, description });
    }

    setTitle("");
    setDescription("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Task Title"
        className="border p-2"
      />

      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Task Description"
        className="border p-2"
      />

      <button
        type="submit"
        className="bg-blue-500 text-white py-2"
      >
        {editTask ? "Update Task" : "Add Task"} 
      </button>

    </form>
  );
}