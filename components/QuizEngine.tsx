import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  XCircle,
  Brain,
  ArrowRight,
  Loader2,
  Award,
  RefreshCcw,
} from "lucide-react";
import { api } from "@/lib/api";

type QuizMode = "practice" | "test";
type QuestionType = "mcq_en_vn" | "mcq_vn_en" | "sa_en_vn" | "sa_vn_en";

interface Question {
  id: string;
  type: QuestionType;
  card: any;
  options?: string[];
  correctAnswer: string;
}

export default function QuizEngine({
  cards,
  mode: initialMode,
}: {
  cards: any[];
  mode: QuizMode;
}) {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<number, any>>({});
  const [feedback, setFeedback] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  // 1. Khởi tạo bộ câu hỏi ngẫu nhiên
  useEffect(() => {
    const generated = cards
      .map((card) => {
        const types: QuestionType[] = [
          "mcq_en_vn",
          "mcq_vn_en",
          "sa_en_vn",
          "sa_vn_en",
        ];
        const type = types[Math.floor(Math.random() * types.length)];

        let correctAnswer = "";
        let options: string[] = [];

        const details = JSON.parse(card.data || "[]");
        const mainDef = details[0]?.definition || "N/A";

        if (type.includes("en_vn")) {
          correctAnswer = mainDef;
        } else {
          correctAnswer = card.word;
        }

        // Tạo distractors cho MCQ
        if (type.startsWith("mcq")) {
          const others = cards.filter((c) => c.id !== card.id);
          const distractors = others
            .sort(() => 0.5 - Math.random())
            .slice(0, 3)
            .map((c) => {
              const d = JSON.parse(c.data || "[]");
              return type.includes("en_vn")
                ? d[0]?.definition || "N/A"
                : c.word;
            });
          options = [correctAnswer, ...distractors].sort(
            () => 0.5 - Math.random()
          );
        }

        return { id: card.id, type, card, options, correctAnswer };
      })
      .sort(() => 0.5 - Math.random());

    setQuestions(generated);
  }, [cards]);

  const currentQuestion = questions[currentIdx];

  // 2. Xử lý trả lời
  const handleAnswer = async (answer: string) => {
    if (loading || (initialMode === "practice" && feedback)) return;

    let isCorrect = false;
    let aiFeedback = "";

    if (currentQuestion.type.startsWith("sa")) {
      setLoading(true);
      try {
        const res = await fetch("http://localhost:8080/api/ai-check", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            question: currentQuestion.type.includes("en_vn")
              ? currentQuestion.card.word
              : currentQuestion.correctAnswer,
            user_answer: answer,
            target_answer: currentQuestion.correctAnswer,
            type: currentQuestion.type,
          }),
        });
        const data = await res.json();
        isCorrect = data.is_correct;
        aiFeedback = data.feedback;
      } catch (e) {
        isCorrect =
          answer.toLowerCase().trim() ===
          currentQuestion.correctAnswer.toLowerCase().trim();
      }
      setLoading(false);
    } else {
      isCorrect = answer === currentQuestion.correctAnswer;
    }

    const answerData = { answer, isCorrect, aiFeedback };
    setUserAnswers((prev) => ({ ...prev, [currentIdx]: answerData }));

    if (initialMode === "practice") {
      setFeedback(answerData);
    } else {
      handleNext();
    }
  };

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(currentIdx + 1);
      setFeedback(null);
    } else {
      setIsFinished(true);
    }
  };

  if (isFinished) {
    const score = Object.values(userAnswers).filter((a) => a.isCorrect).length;
    return (
      <div className="max-w-2xl mx-auto bg-white rounded-[2.5rem] p-12 shadow-2xl text-center border border-slate-100">
        <div className="w-24 h-24 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <Award className="text-indigo-600" size={48} />
        </div>
        <h2 className="text-4xl font-black text-slate-800 mb-2">Hoàn thành!</h2>
        <p className="text-slate-500 mb-8 italic">
          "Practice makes perfect. Keep it up!"
        </p>

        <div className="grid grid-cols-2 gap-4 mb-10">
          <div className="bg-slate-50 p-6 rounded-3xl">
            <p className="text-sm text-slate-400 uppercase font-bold tracking-widest">
              Đúng
            </p>
            <p className="text-4xl font-black text-green-500">{score}</p>
          </div>
          <div className="bg-slate-50 p-6 rounded-3xl">
            <p className="text-sm text-slate-400 uppercase font-bold tracking-widest">
              Tổng câu
            </p>
            <p className="text-4xl font-black text-slate-800">
              {questions.length}
            </p>
          </div>
        </div>

        <button
          onClick={() => window.location.reload()}
          className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold text-lg shadow-xl shadow-indigo-200 hover:bg-indigo-700 transition flex items-center justify-center gap-2"
        >
          <RefreshCcw size={20} /> Thử lại bộ này
        </button>
      </div>
    );
  }

  if (!currentQuestion)
    return (
      <div className="flex justify-center p-20">
        <Loader2 className="animate-spin text-indigo-500" size={40} />
      </div>
    );

  return (
    <div className="max-w-3xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-10 flex items-center gap-6">
        <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-indigo-500 to-violet-500"
            initial={{ width: 0 }}
            animate={{
              width: `${((currentIdx + 1) / questions.length) * 100}%`,
            }}
          />
        </div>
        <span className="font-bold text-slate-400">
          {currentIdx + 1} / {questions.length}
        </span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentIdx}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="bg-white rounded-[3rem] p-10 md:p-14 shadow-xl border border-slate-100"
        >
          <div className="inline-block px-4 py-1.5 bg-indigo-50 text-indigo-600 rounded-full text-xs font-black uppercase tracking-widest mb-6">
            {currentQuestion.type.startsWith("mcq")
              ? "Trắc nghiệm"
              : "Tự luận (AI Check)"}
          </div>

          <h3 className="text-sm text-slate-400 font-bold mb-2 uppercase">
            Câu hỏi:
          </h3>
          <div className="text-3xl md:text-4xl font-black text-slate-800 mb-12 leading-tight">
            {currentQuestion.type.includes("vn_en") ? (
              <span className="text-indigo-600">
                {JSON.parse(currentQuestion.card.data)[0].definition}
              </span>
            ) : (
              <span>
                Dịch nghĩa của từ:{" "}
                <span className="text-indigo-600">
                  "{currentQuestion.card.word}"
                </span>
              </span>
            )}
          </div>

          {/* Render MCQ */}
          {currentQuestion.type.startsWith("mcq") ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentQuestion.options?.map((opt, i) => {
                const isSelected = userAnswers[currentIdx]?.answer === opt;
                const isCorrect = opt === currentQuestion.correctAnswer;
                const showFeedback = initialMode === "practice" && feedback;

                return (
                  <button
                    key={i}
                    disabled={!!feedback && initialMode === "practice"}
                    onClick={() => handleAnswer(opt)}
                    className={`p-6 rounded-3xl border-2 text-left transition-all duration-300 font-bold text-lg relative
                      ${
                        !showFeedback
                          ? "border-slate-100 hover:border-indigo-500 hover:bg-indigo-50"
                          : isCorrect
                          ? "border-green-500 bg-green-50 text-green-700"
                          : isSelected
                          ? "border-red-500 bg-red-50 text-red-700"
                          : "border-slate-50 opacity-50"
                      }
                    `}
                  >
                    {opt}
                    {showFeedback && isCorrect && (
                      <CheckCircle2 className="absolute right-4 top-1/2 -translate-y-1/2 text-green-500" />
                    )}
                    {showFeedback && isSelected && !isCorrect && (
                      <XCircle className="absolute right-4 top-1/2 -translate-y-1/2 text-red-500" />
                    )}
                  </button>
                );
              })}
            </div>
          ) : (
            /* Render Tự luận */
            <div className="space-y-6">
              <input
                autoFocus
                disabled={(!!feedback && initialMode === "practice") || loading}
                onKeyDown={(e) =>
                  e.key === "Enter" && handleAnswer((e.target as any).value)
                }
                placeholder="Nhập câu trả lời của bạn..."
                className="w-full p-6 bg-slate-50 border-2 border-slate-100 rounded-3xl text-xl font-bold outline-none focus:border-indigo-500 focus:bg-white transition-all"
              />
              <p className="text-xs text-slate-400 italic">
                Nhấn Enter để gửi đáp án
              </p>
            </div>
          )}

          {/* Feedback Section for Practice Mode */}
          {initialMode === "practice" && feedback && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`mt-10 p-6 rounded-3xl border ${
                feedback.isCorrect
                  ? "bg-green-50 border-green-100"
                  : "bg-red-50 border-red-100"
              }`}
            >
              <div className="flex items-center gap-3 mb-2">
                {feedback.isCorrect ? (
                  <CheckCircle2 className="text-green-600" />
                ) : (
                  <XCircle className="text-red-600" />
                )}
                <span
                  className={`font-black uppercase text-sm ${
                    feedback.isCorrect ? "text-green-700" : "text-red-700"
                  }`}
                >
                  {feedback.isCorrect ? "Chính xác!" : "Chưa đúng"}
                </span>
              </div>
              <p className="text-slate-700 font-medium mb-2">
                Đáp án chuẩn:{" "}
                <span className="font-bold text-indigo-600">
                  {currentQuestion.correctAnswer}
                </span>
              </p>
              {feedback.aiFeedback && (
                <p className="text-sm text-slate-500 border-t border-slate-200 pt-2 mt-2">
                  AI nhận xét: {feedback.aiFeedback}
                </p>
              )}

              <button
                onClick={handleNext}
                className="mt-6 w-full py-4 bg-slate-900 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-black transition"
              >
                Tiếp tục <ArrowRight size={20} />
              </button>
            </motion.div>
          )}

          {loading && (
            <div className="mt-6 flex items-center justify-center gap-3 text-indigo-600 font-bold animate-pulse">
              <Brain className="animate-bounce" /> AI đang thẩm định câu trả
              lời...
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
