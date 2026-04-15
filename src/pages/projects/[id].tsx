import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { supabase } from '@/lib/supabaseClient';
import { Protected } from '@/components/Protected';

type Project = {
  id: string;
  name: string;
  description: string | null;
};

type Task = {
  id: string;
  title: string;
  completed: boolean;
  due_date: string | null;
};

export default function ProjectDetail() {
  const router = useRouter();
  const { id } = router.query as { id: string };
  const [project, setProject] = useState<Project | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    if (!id) return;
    // fetch project
    supabase
      .from('projects')
      .select('*')
      .eq('id', id)
      .single()
      .then(({ data }) => setProject(data as Project));

    // fetch tasks
    supabase
      .from('tasks')
      .select('*')
      .eq('project_id', id)
      .then(({ data }) => setTasks((data as Task[]) ?? []));
  }, [id]);

  const toggleTask = async (taskId: string, completed: boolean) => {
    await supabase.from('tasks').update({ completed: !completed }).eq('id', taskId);
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, completed: !completed } : t))
    ;
  };

  if (!project) return <Protected>Loading …</Protected>;

  return (
    <Protected>
      <div className="p-8">
        <h1 className="text-3xl font-bold">{project.name}</h1>
        <p className="mt-2 text-gray-700">{project.description}</p>

        <h2 className="mt-6 text-2xl font-semibold">Tasks</h2>
        <ul className="mt-4 space-y-2">
          {tasks.map((t) => (
            <li key={t.id} className="flex items-center space-x-3 rounded border p-3">
              <input
                type="checkbox"
                checked={t.completed}
                onChange={() => toggleTask(t.id, t.completed)}
                className="h-5 w-5"
              />
              <span className={t.completed ? 'line-through' : ''}>{t.title}</span>
            </li>
          ))}
        </ul>
      </div>
    </Protected>
  );
}
