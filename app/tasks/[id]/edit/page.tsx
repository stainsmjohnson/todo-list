"use client";

import { useParams, useRouter } from "next/navigation";
import TaskForm from "../../../../components/TaskForm";
import { useTodoStore } from "../../../../lib/store";

export default function EditTaskPage() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;
  const getById = useTodoStore((s) => s.getById);
  const task = getById(id);

  return (
    <TaskForm mode="edit" initial={task} onCancel={() => router.back()} onSubmit={() => router.push("/")} />
  );
}


