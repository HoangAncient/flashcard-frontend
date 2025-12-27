"use client";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import FlashcardComponent from "@/components/Flashcard";
import { ChevronLeft, ChevronRight, Shuffle, Plus } from "lucide-react";

export default function StudyPage() {
  const { id } = useParams();
  const [cards, setCards] = useState<any[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Fetch cards from backend
  useEffect(() => {
    fetch(`http://localhost:8080/api/sets/${id}/cards`)
      .then((res) => res.json())
      .then((data) => setCards(data));
  }, [id]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") nextCard();
      if (e.key === "ArrowLeft") prevCard();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentIndex, cards.length]);

  const nextCard = () => setCurrentIndex((prev) => (prev + 1) % cards.length);
  const prevCard = () =>
    setCurrentIndex((prev) => (prev - 1 + cards.length) % cards.length);

  const shuffleCards = () => {
    const shuffled = [...cards].sort(() => Math.random() - 0.5);
    setCards(shuffled);
    setCurrentIndex(0);
  };

  if (cards.length === 0)
    return <div className="p-10 text-center">No cards yet. Create one!</div>;

  return (
    <main className="min-h-screen bg-slate-50 flex flex-col items-center py-12 px-4">
      <div className="flex gap-4 mb-8">
        <button
          onClick={shuffleCards}
          className="flex items-center gap-2 px-4 py-2 bg-white border rounded-lg hover:bg-slate-50 transition shadow-sm"
        >
          <Shuffle size={18} /> Shuffle
        </button>
        <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition shadow-md">
          <Plus size={18} /> Add Card
        </button>
      </div>

      <div className="w-full max-w-2xl flex items-center justify-between gap-8">
        <button
          onClick={prevCard}
          className="p-4 rounded-full bg-white shadow-lg hover:scale-110 transition"
        >
          <ChevronLeft />
        </button>

        <FlashcardComponent card={cards[currentIndex]} />

        <button
          onClick={nextCard}
          className="p-4 rounded-full bg-white shadow-lg hover:scale-110 transition"
        >
          <ChevronRight />
        </button>
      </div>

      <div className="mt-8 text-slate-500 font-medium">
        {currentIndex + 1} / {cards.length}
      </div>
    </main>
  );
}
