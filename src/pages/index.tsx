import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import Link from 'next/link';
import { Protected } from '@/components/Protected';

type Project = {
  id: string;
  name: string;
  description: string | null;
};

export default function Home() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newDesc, setNewDesc] = useState('');

  const fetchProjects = async () => {
    const { data } = await supabase.from('projects').select('*');
    setProjects(data as Project[]);
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    await supabase.from('projects').insert({ name: newName, description: newDesc });
    setNewName('');
    setNewDesc('');
    setShowForm(false);
    fetchProjects();
  };

  return (
    <Protected>
      <div className="p-8">
        <h1 className="text-3xl font-bold">Your Projects</h1>
        <button
          onClick={() => setShowForm(true)}
          className="mt-4 rounded bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700"
        >
          + New Project
        </button>
        {showForm && (
          <form onSubmit={handleCreate} className="mt-4 space-y-3 rounded border p-4 shadow-md">
            <input
              type="text"
              placeholder="Project name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              required
              className="w-full rounded border p-2"
            />
            <textarea
              placeholder="Description (optional)"
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              className="w-full rounded border p-2"
            />
            <div className="flex space-x-2">
              <button
                type="submit"
                className="rounded bg-green-600 px-3 py-1 text-white"
              >
                Create
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="rounded bg-gray-300 px-3 py-1"
              >
                Cancel
              </button>
            </div>
          </form>
        )}
        <ul className="mt-6 space-y-2">
          {projects.map((p) => (
            <li key={p.id} className="rounded border p-3">
              <Link href={`/projects/${p.id}`} className="text-xl font-medium underline">
                {p.name}
              </Link>
              <p className="text-gray-600">{p.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </Protected>
  );
}
