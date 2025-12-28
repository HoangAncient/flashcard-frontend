"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { StudySet } from "@/types";
import CreateSetModal from "@/components/CreateSetModal";
import { BookOpen, Plus, Trash2, Pencil } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const [sets, setSets] = useState<StudySet[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    loadSets();
  }, []);

  const loadSets = async () => {
    const data = await api.getSets();
    setSets(data);
  };

  const handleDelete = async (e: React.MouseEvent, id: number) => {
    e.stopPropagation(); // QUAN TRỌNG: Ngăn chặn click nhảy vào trang chi tiết
    if (confirm("Xóa học phần này?")) {
      await api.deleteSet(id);
      loadSets();
    }
  };

  const handleEdit = async (
    e: React.MouseEvent,
    id: number,
    oldTitle: string
  ) => {
    e.stopPropagation();
    const newTitle = prompt("Đổi tên học phần:", oldTitle);
    if (newTitle) {
      await api.updateSet(id, newTitle);
      loadSets();
    }
  };

  return (
    <main className="max-w-7xl mx-auto p-8">
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-3xl font-bold text-slate-800">IELTS Flashcards</h1>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-indigo-600 text-white px-6 py-3 rounded-xl flex items-center gap-2 hover:bg-indigo-700 transition shadow-lg"
        >
          <Plus size={20} /> Tạo học phần
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {sets.map((set) => (
          <div
            key={set.id}
            onClick={() => router.push(`/sets/${set.id}`)}
            className="group cursor-pointer bg-white p-6 rounded-2xl border border-slate-200 hover:border-indigo-500 hover:shadow-xl transition-all relative"
          >
            <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={(e) => handleEdit(e, set.id, set.title)}
                className="p-2 bg-slate-100 text-slate-600 rounded-lg hover:bg-indigo-100"
              >
                <Pencil size={14} />
              </button>
              <button
                onClick={(e) => handleDelete(e, set.id)}
                className="p-2 bg-slate-100 text-red-500 rounded-lg hover:bg-red-100"
              >
                <Trash2 size={14} />
              </button>
            </div>

            <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 mb-4">
              <BookOpen size={24} />
            </div>
            <h3 className="text-xl font-bold text-slate-800">{set.title}</h3>
          </div>
        ))}
      </div>
      {isModalOpen && (
        <CreateSetModal
          onClose={() => setIsModalOpen(false)}
          onCreated={loadSets}
        />
      )}
    </main>
  );
}
