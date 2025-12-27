export interface Flashcard {
  id: number;
  set_id: number;
  front: string; // "Word (IPA)"
  back: string;  // "Meanings + Examples"
  word: string;
  ipa: string;
  meanings: string[];
  examples: string[];
}

export interface StudySet {
  id: number;
  title: string;
  flashcards?: Flashcard[];
}