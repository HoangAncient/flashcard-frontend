export interface MeaningDetail {
  definition: string;
  example: string;
  synonyms: string[];
}

export interface Flashcard {
  id: number;
  set_id: number;
  word: string;
  ipa: string;
  data: string; // Chứa stringified MeaningDetail[]
}

export interface StudySet {
  id: number;
  title: string;
}