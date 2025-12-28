"use client";
import { useState } from "react";
import { api } from "@/lib/api";
import { Loader2, Sparkles } from "lucide-react";

export default function CreateCardModal({ setId, onClose, onCreated }: any) {
  const [word, setWord] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.createCardAI(setId, word);
      onCreated();
      onClose();
    } catch (err) {
      alert("Lỗi khi gọi AI, hãy kiểm tra lại Backend/Gemini Key!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-[100]">
      <div className="bg-white p-8 rounded-2xl w-full max-w-md shadow-2xl">
        <div className="flex items-center gap-2 mb-2 text-indigo-600">
          <Sparkles size={18} />
          <span className="text-sm font-bold uppercase">
            AI Smart Generator
          </span>
        </div>
        <h2 className="text-2xl font-bold mb-6">Thêm từ mới</h2>

        <form onSubmit={handleSubmit}>
          <input
            autoFocus
            disabled={loading}
            className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none mb-2 text-lg disabled:opacity-50"
            placeholder="Nhập từ hoặc cụm từ..."
            value={word}
            onChange={(e) => setWord(e.target.value)}
          />
          <p className="text-xs text-slate-400 mb-6">
            AI sẽ tự động sửa lỗi, thêm phiên âm, dịch nghĩa và ví dụ.
          </p>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 text-slate-500 font-semibold"
            >
              Hủy
            </button>
            <button
              disabled={loading || !word}
              type="submit"
              className="flex-1 py-3 bg-indigo-600 text-white rounded-xl font-semibold flex items-center justify-center gap-2 disabled:bg-slate-300"
            >
              {loading ? (
                <Loader2 className="animate-spin" size={20} />
              ) : (
                "Tạo thẻ"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
