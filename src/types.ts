/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Student {
  name: string;
  preTestScore: number | null;
  postTestScore: number | null;
  improvement: number | null;
  completedPre: boolean;
  completedPost: boolean;
  rating: string;
}

export interface Question {
  id: number;
  text: string;
  options: string[];
  answerIndex: number; // 0-indexed
}

export interface LeaderboardRecord {
  name: string;
  preTestScore: number;
  postTestScore: number;
  improvement: number;
  rating: string;
  timestamp: string;
}

export interface GameCard {
  id: string;
  name: string;
  category: 'input' | 'output' | 'processing_storage';
  icon: string;
  description: string;
}

export interface MatchPair {
  id: number;
  term: string;
  definition: string;
  matched: boolean;
}
