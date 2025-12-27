"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Volume2 } from "lucide-react";

export default function FlashcardComponent({ card }: { card: any }) {
  const [isFlipped, setIsFlipped] = useState(false);

  const speak = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div
      className="w-full max-w-md h-80 perspective-1000 cursor-pointer"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <motion.div
        className="relative w-full h-full transition-all duration-500 preserve-3d"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
      >
        {/* Front Side */}
        <div className="absolute inset-0 backface-hidden bg-white border-2 border-indigo-500 rounded-3xl shadow-2xl flex flex-col items-center justify-center p-6">
          <span className="text-sm text-indigo-400 font-medium mb-4 uppercase tracking-widest">
            Term
          </span>
          <h2 className="text-4xl font-bold text-slate-800 text-center">
            {card.word}
          </h2>
          <p className="text-indigo-600 font-mono mt-2">{card.ipa}</p>
          <button
            onClick={(e) => {
              e.stopPropagation();
              speak(card.word);
            }}
            className="mt-6 p-3 rounded-full bg-indigo-50 hover:bg-indigo-100 text-indigo-600 transition"
          >
            <Volume2 size={24} />
          </button>
        </div>

        {/* Back Side */}
        <div className="absolute inset-0 backface-hidden bg-indigo-600 text-white rounded-3xl shadow-2xl flex flex-col items-start p-8 rotate-y-180 overflow-y-auto">
          <span className="text-sm text-indigo-200 font-medium mb-4 uppercase tracking-widest text-center w-full">
            Definition
          </span>
          <div className="w-full">
            <p className="text-xl font-medium leading-relaxed mb-4">
              {card.back}
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
