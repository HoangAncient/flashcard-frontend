"use client";
import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { api } from "@/lib/api";
import FlashcardComponent from "@/components/Flashcard";
import CreateCardModal from "@/components/CreateCardModal";
import {
  ChevronLeft,
  ChevronRight,
  Shuffle,
  Plus,
  Trash2,
  Pencil,
  BrainCircuit,
  List,
  ArrowLeft,
} from "lucide-react";

// Helper component để hiển thị nội dung JSON trong danh sách
const CardDetailRow = ({ dataStr }: { dataStr: string }) => {
  try {
    const details: any[] = JSON.parse(dataStr || "[]");
    if (!details.length)
      return <span className="text-slate-400 italic">No details</span>;

    return (
      <div className="space-y-4 mt-2">
        {details.map((item, idx) => (
          <div
            key={idx}
            className="bg-slate-50 p-3 rounded-lg border border-slate-100"
          >
            <div className="flex gap-2">
              <span className="font-bold text-indigo-600 min-w-[20px]">
                {idx + 1}.
              </span>
              <div className="flex-1">
                <p className="font-semibold text-slate-800">
                  {item.definition}
                </p>
                <p className="text-sm text-slate-500 italic mt-1">
                  Ex: "{item.example}"
                </p>
                {item.synonyms?.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-2">
                    {item.synonyms.map((s: string) => (
                      <span
                        key={s}
                        className="text-[10px] bg-white border border-slate-200 px-1.5 py-0.5 rounded text-slate-500"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  } catch (e) {
    return <span className="text-red-400 text-xs">Error displaying data</span>;
  }
};

export default function StudyPage() {
  const { id } = useParams();
  const router = useRouter();
  const setId = Number(id);

  const [cards, setCards] = useState<any[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (setId) loadCards();
  }, [setId]);

  const loadCards = async () => {
    try {
      const data = await api.getCards(setId);
      setCards(data);
    } catch (error) {
      console.error("Failed to load cards", error);
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (cards.length === 0) return;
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

  const handleDeleteCard = async (cardId: number) => {
    if (confirm("Xóa thẻ này vĩnh viễn?")) {
      await api.deleteCard(cardId);
      loadCards();
    }
  };

  return (
    <main className="min-h-screen bg-slate-50/50 py-10 px-4 md:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Navigation Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <button
            onClick={() => router.push("/")}
            className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition font-semibold"
          >
            <ArrowLeft size={20} /> Thư viện
          </button>

          <div className="flex gap-3">
            <button
              onClick={shuffleCards}
              className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition font-medium text-slate-700 shadow-sm"
            >
              <Shuffle size={18} /> Shuffle
            </button>
            <button
              onClick={() => router.push(`/sets/${id}/quiz`)}
              className="flex items-center gap-2 px-4 py-2.5 bg-amber-500 text-white rounded-xl hover:bg-amber-600 transition shadow-lg shadow-amber-200 font-bold"
            >
              <BrainCircuit size={18} /> Test
            </button>
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition shadow-lg shadow-indigo-200 font-bold"
            >
              <Plus size={18} /> Add Card
            </button>
          </div>
        </div>

        {/* Main Slider Section */}
        {cards.length > 0 ? (
          <div className="flex flex-col items-center mb-16">
            <div className="w-full flex items-center justify-center gap-4 md:gap-10">
              <button
                onClick={prevCard}
                className="hidden md:block p-4 rounded-full bg-white shadow-lg border border-slate-100 hover:scale-110 hover:border-indigo-500 hover:text-indigo-600 transition text-slate-400"
              >
                <ChevronLeft size={32} />
              </button>

              <FlashcardComponent card={cards[currentIndex]} />

              <button
                onClick={nextCard}
                className="hidden md:block p-4 rounded-full bg-white shadow-lg border border-slate-100 hover:scale-110 hover:border-indigo-500 hover:text-indigo-600 transition text-slate-400"
              >
                <ChevronRight size={32} />
              </button>
            </div>

            {/* Mobile Controls */}
            <div className="flex md:hidden gap-8 mt-6">
              <button
                onClick={prevCard}
                className="p-4 rounded-full bg-white shadow border"
              >
                <ChevronLeft />
              </button>
              <button
                onClick={nextCard}
                className="p-4 rounded-full bg-white shadow border"
              >
                <ChevronRight />
              </button>
            </div>

            <div className="mt-8 px-5 py-1.5 bg-white border border-slate-200 text-slate-500 rounded-full font-bold text-sm shadow-sm">
              {currentIndex + 1} / {cards.length}
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-20 text-center border-2 border-dashed border-slate-200 mb-10">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
              <Plus size={32} />
            </div>
            <p className="text-slate-500 text-lg font-medium">
              Học phần trống.
            </p>
            <p className="text-slate-400 text-sm mt-1">
              Hãy thêm thẻ mới để bắt đầu học.
            </p>
          </div>
        )}

        {/* List View Section */}
        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
          <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex items-center gap-3">
            <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg">
              <List size={20} />
            </div>
            <h2 className="font-bold text-slate-800 text-lg">
              Danh sách từ vựng ({cards.length})
            </h2>
          </div>

          <div className="divide-y divide-slate-100">
            {cards.map((card, index) => (
              <div
                key={card.id}
                className="p-6 hover:bg-slate-50 transition group flex flex-col md:flex-row gap-6"
              >
                {/* Cột trái: Từ vựng & IPA */}
                <div className="md:w-1/4 flex gap-4">
                  <span className="text-slate-300 font-mono font-bold pt-1">
                    #{index + 1}
                  </span>
                  <div>
                    <p className="text-xl font-bold text-indigo-900">
                      {card.word}
                    </p>
                    <p className="text-sm text-indigo-500 font-mono mt-1 bg-indigo-50 px-2 py-1 rounded inline-block">
                      {card.ipa}
                    </p>
                  </div>
                </div>

                {/* Cột phải: Chi tiết nghĩa */}
                <div className="md:w-3/4">
                  <div className="text-sm text-slate-600">
                    <CardDetailRow dataStr={card.data} />
                  </div>
                </div>

                {/* Nút hành động */}
                <div className="md:w-auto flex items-start justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => handleDeleteCard(card.id)}
                    className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition"
                    title="Xóa thẻ"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {isModalOpen && (
        <CreateCardModal
          setId={setId}
          onClose={() => setIsModalOpen(false)}
          onCreated={loadCards}
        />
      )}
    </main>
  );
}
