"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import TaskCard from "@/components/TaskCard";

type Task = {
  title: string;
  assignedTo: string;
  status: string;
  dueDate: string;
  priority: string;
};

export default function Home() {

  const [taskInput, setTaskInput] = useState("");

  const [assignedTo, setAssignedTo] = useState("");

  const [dueDate, setDueDate] = useState("");

  const [priority, setPriority] = useState("Medium");

  const [tasks, setTasks] = useState<Task[]>(() => {

    if (typeof window !== "undefined") {

      const savedTasks = localStorage.getItem("tasks");

      return savedTasks ? JSON.parse(savedTasks) : [];
    }

    return [];
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  function addTask() {

    if (
      taskInput.trim() === "" ||
      assignedTo.trim() === "" ||
      dueDate.trim() === ""
    ) return;

    const newTask: Task = {
      title: taskInput,
      assignedTo,
      status: "Todo",
      dueDate,
      priority,
    };

    setTasks([...tasks, newTask]);

    setTaskInput("");
    setAssignedTo("");
    setDueDate("");
    setPriority("Medium");
  }

  function deleteTask(indexToDelete: number) {

    const updatedTasks = tasks.filter(
      (_, index) => index !== indexToDelete
    );

    setTasks(updatedTasks);
  }

  function updateTaskStatus(indexToUpdate: number) {

    const updatedTasks = [...tasks];

    const currentStatus =
      updatedTasks[indexToUpdate].status;

    if (currentStatus === "Todo") {
      updatedTasks[indexToUpdate].status =
        "In Progress";
    }

    else if (currentStatus === "In Progress") {
      updatedTasks[indexToUpdate].status =
        "Completed";
    }

    else {
      updatedTasks[indexToUpdate].status =
        "Todo";
    }

    setTasks(updatedTasks);
  }

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white flex">

      <Sidebar />

      <section className="flex-1 p-8">

        {/* Header */}
        <div className="mb-10">

          <h1 className="text-5xl font-bold">
            Decode Tasks
          </h1>

          <p className="text-white/50 mt-2">
            Manage your creative workflow.
          </p>

        </div>

        {/* Inputs */}
        <div className="grid grid-cols-5 gap-4 mb-8">

          <input
            type="text"
            placeholder="Enter task..."
            value={taskInput}
            onChange={(e) =>
              setTaskInput(e.target.value)
            }
            className="bg-white/5 border border-white/10 rounded-2xl px-5 py-4 outline-none"
          />

          <input
            type="text"
            placeholder="Assign to..."
            value={assignedTo}
            onChange={(e) =>
              setAssignedTo(e.target.value)
            }
            className="bg-white/5 border border-white/10 rounded-2xl px-5 py-4 outline-none"
          />

          <input
            type="date"
            value={dueDate}
            onChange={(e) =>
              setDueDate(e.target.value)
            }
            className="bg-white/5 border border-white/10 rounded-2xl px-5 py-4 outline-none"
          />

          <select
            value={priority}
            onChange={(e) =>
              setPriority(e.target.value)
            }
            className="bg-white/5 border border-white/10 rounded-2xl px-5 py-4 outline-none"
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>

          <button
            onClick={addTask}
            className="bg-white text-black rounded-2xl font-semibold"
          >
            Add Task
          </button>

        </div>

        {/* Tasks */}
        <div className="space-y-4">

          {tasks.length === 0 && (

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-white/40">
              No tasks added yet.
            </div>

          )}

          {tasks.map((task, index) => (

            <TaskCard
              key={index}
              title={task.title}
              assignedTo={task.assignedTo}
              dueDate={task.dueDate}
              priority={task.priority}
              status={task.status}
              onDelete={() =>
                deleteTask(index)
              }
              onStatusChange={() =>
                updateTaskStatus(index)
              }
            />

          ))}

        </div>

      </section>

    </main>
  );
}