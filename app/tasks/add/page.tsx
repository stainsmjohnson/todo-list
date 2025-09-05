"use client";

import { useRouter } from "next/navigation";
import TaskForm from "../../../components/TaskForm";

export default function AddTaskPage() {
  const router = useRouter();

  return (
    <TaskForm
      mode="add"
      onCancel={() => router.back()}
      onSubmit={() => router.push("/")}
    />
  );
}


