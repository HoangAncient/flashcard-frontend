"use client";
import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { api } from "@/lib/api";
import QuizEngine from "@/components/QuizEngine";
import { ChevronLeft, GraduationCap, FileText } from "lucide-react";

export default function QuizContainer() {
  const { id } = useParams();
  const router = useRouter();
  const [cards, setCards] = useState([]);
  const [mode, setMode] = useState<"selection" | "practice" | "test">(
    "selection"
  );

  useEffect(() => {
    api.getCards(Number(id)).then(setCards);
  }, [id]);

  if (mode === "selection") {
    return (
      <main className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="max-w-4xl w-full">
          <button
            onClick={() => router.back()}
            className="mb-8 flex items-center gap-2 text-slate-400 hover:text-indigo-600 transition font-bold"
          >
            <ChevronLeft /> Quay lại học phần
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Luyện tập */}
            <div
              onClick={() => setMode("practice")}
              className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-xl hover:shadow-2xl hover:border-indigo-500 transition-all cursor-pointer group"
            >
              <div className="w-16 h-16 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
                <GraduationCap size={32} />
              </div>
              <h2 className="text-3xl font-black text-slate-800 mb-4">
                Chế độ Luyện tập
              </h2>
              <p className="text-slate-500 leading-relaxed mb-8">
                Học từ từ, xem đáp án ngay sau mỗi câu hỏi. AI sẽ giải thích tại
                sao bạn đúng hoặc sai.
              </p>
              <div className="text-indigo-600 font-bold flex items-center gap-2">
                Bắt đầu học ngay →
              </div>
            </div>

            {/* Kiểm tra */}
            <div
              onClick={() => setMode("test")}
              className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-xl hover:shadow-2xl hover:border-amber-500 transition-all cursor-pointer group"
            >
              <div className="w-16 h-16 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
                <FileText size={32} />
              </div>
              <h2 className="text-3xl font-black text-slate-800 mb-4">
                Chế độ Kiểm tra
              </h2>
              <p className="text-slate-500 leading-relaxed mb-8">
                Thử thách bản thân với áp lực phòng thi. Chỉ biết kết quả cuối
                cùng sau khi đã nộp bài.
              </p>
              <div className="text-amber-600 font-bold flex items-center gap-2">
                Bắt đầu thi thử →
              </div>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 py-20 px-4">
      <QuizEngine cards={cards} mode={mode as any} />
    </main>
  );
}
