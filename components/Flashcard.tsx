"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Volume2 } from "lucide-react";

// Định nghĩa kiểu dữ liệu chi tiết
interface MeaningDetail {
  definition: string;
  example: string;
  synonyms: string[];
}

export default function FlashcardComponent({ card }: { card: any }) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [details, setDetails] = useState<MeaningDetail[]>([]);

  // Parse dữ liệu JSON mỗi khi card thay đổi
  useEffect(() => {
    try {
      if (card.data) {
        setDetails(JSON.parse(card.data));
      } else {
        setDetails([]);
      }
    } catch (e) {
      console.error("Lỗi parse JSON card data:", e);
      setDetails([]);
    }
  }, [card]);

  const speak = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US"; // Giọng Anh Mỹ
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div
      className="w-full max-w-lg h-[500px] perspective-1000 cursor-pointer group"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <motion.div
        className="relative w-full h-full preserve-3d transition-all duration-700"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
      >
        {/* === MẶT TRƯỚC === */}
        <div className="absolute inset-0 backface-hidden bg-white border-2 border-slate-100 rounded-[2.5rem] shadow-xl flex flex-col items-center justify-center p-8">
          <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-6">
            Flashcard
          </span>
          <h2 className="text-5xl font-black text-slate-800 text-center mb-3">
            {card.word}
          </h2>
          <p className="text-2xl text-indigo-500 font-mono mb-8">{card.ipa}</p>

          <button
            onClick={(e) => {
              e.stopPropagation();
              speak(card.word);
            }}
            className="p-4 rounded-full bg-indigo-50 text-indigo-600 hover:bg-indigo-600 hover:text-white transition-all shadow-sm hover:shadow-md"
          >
            <Volume2 size={32} />
          </button>
        </div>

        {/* === MẶT SAU (Đã fix lỗi ngược chữ & hiển thị danh sách) === */}
        <div
          className="absolute inset-0 backface-hidden bg-slate-900 text-white rounded-[2.5rem] shadow-xl p-8 overflow-y-auto custom-scrollbar"
          style={{ transform: "rotateY(180deg)" }}
        >
          <div className="flex items-center gap-3 mb-6 border-b border-slate-700 pb-4">
            <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center font-bold">
              ?
            </div>
            <h3 className="font-bold uppercase tracking-widest text-indigo-400">
              Definitions
            </h3>
          </div>

          <div className="space-y-8">
            {details.length > 0 ? (
              details.map((item, idx) => (
                <div key={idx} className="relative pl-4">
                  {/* Số thứ tự */}
                  <div className="absolute -left-2 top-0 text-4xl font-black text-slate-700 opacity-30 select-none">
                    {idx + 1}
                  </div>

                  {/* Nghĩa tiếng Việt */}
                  <p className="text-xl font-bold text-white mb-2 relative z-10">
                    {item.definition}
                  </p>

                  {/* Ví dụ */}
                  <div className="pl-4 border-l-2 border-indigo-500 mb-3">
                    <p className="text-slate-300 italic text-sm leading-relaxed">
                      &quot{item.example}&quot
                    </p>
                  </div>

                  {/* Đồng nghĩa */}
                  {item.synonyms && item.synonyms.length > 0 && (
                    <div className="flex flex-wrap gap-2 items-center">
                      <span className="text-[10px] uppercase font-bold text-slate-500">
                        Syn:
                      </span>
                      {item.synonyms.map((syn, i) => (
                        <span
                          key={i}
                          className="px-2 py-1 rounded bg-slate-800 border border-slate-700 text-xs text-indigo-300"
                        >
                          {syn}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))
            ) : (
              <p className="text-slate-500 italic text-center mt-10">
                Chưa có dữ liệu chi tiết.
              </p>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
