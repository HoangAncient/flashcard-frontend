"use client";
import { useState } from "react";
import { api } from "@/lib/api";

export default function CreateSetModal({ onClose, onCreated }: any) {
  const [title, setTitle] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.createSet(title);
    onCreated();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-[100]">
      <div className="bg-white p-8 rounded-2xl w-full max-w-md shadow-2xl animate-in fade-in zoom-in duration-200">
        <h2 className="text-2xl font-bold mb-6">Tạo học phần mới</h2>
        <form onSubmit={handleSubmit}>
          <input
            autoFocus
            className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none mb-6 text-lg"
            placeholder="Ví dụ: IELTS Writing Task 2..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 text-slate-500 font-semibold"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="flex-1 py-3 bg-indigo-600 text-white rounded-xl font-semibold"
            >
              Tạo ngay
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
