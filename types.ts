/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type AppScreen = 'menu' | 'theory' | 'prep_quiz' | 'translation_game' | 'sentence_builder';

export interface PrepositionExercise {
  id: number;
  sentence: string;
  translation: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface TranslationExercise {
  id: number;
  spanish: string;
  armenian: string;
  hint: string;
}

export interface SentenceExercise {
  id: number;
  words: string[];
  correctSentence: string;
  translation: string;
}

export interface TheoryPoint {
  title: string;
  explanation: string;
  example: string;
  translation: string;
}
