"use client";
import { useState } from "react";

export default function QuizPage() {
  const [step, setStep] = useState("config"); // config | playing | result
  const [numQuestions, setNumQuestions] = useState(10);
  const [score, setScore] = useState(0);

  // Logic:
  // 1. Lấy N câu hỏi ngẫu nhiên từ bộ học phần.
  // 2. Với mỗi câu, hiển thị "Nghĩa" (Back) và 4 đáp án "Từ" (Front).
  // 3. Tính điểm cuối cùng.

  return (
    <div className="max-w-2xl mx-auto py-20 px-4">
      {step === "config" && (
        <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100">
          <h1 className="text-2xl font-bold mb-6">Thiết lập bài kiểm tra</h1>
          <label className="block mb-4">Số lượng câu hỏi:</label>
          <input
            type="number"
            value={numQuestions}
            onChange={(e) => setNumQuestions(Number(e.target.value))}
            className="w-full p-3 border rounded-xl mb-6 focus:ring-2 ring-indigo-500 outline-none"
          />
          <button
            onClick={() => setStep("playing")}
            className="w-full py-4 bg-indigo-600 text-white rounded-xl font-bold text-lg hover:bg-indigo-700 transition"
          >
            Bắt đầu làm bài
          </button>
        </div>
      )}
      {/* Logic Playing và Result sẽ render tương tự */}
    </div>
  );
}
