export type Level = 'beginner' | 'intermediate' | 'advanced';
export type Goal = 'flexibility' | 'strength' | 'technique' | 'general';
export type Apparatus = 'rope' | 'hoop' | 'ball' | 'clubs' | 'ribbon';

export interface UserProfile {
  name: string;
  age: number;
  level: Level;
  goal: Goal;
}

export type ExerciseCategory = 'warmup_general' | 'warmup_specific' | 'difficulty' | 'apparatus' | 'strength';

export interface Exercise {
  id: string;
  title: string;
  description: string;
  category: ExerciseCategory;
  levelRequeriment: Level[]; // Levels this exercise is suitable for
  imageUrl?: string; // Optional for now
  videoUrl?: string; // Optional for now
  durationSeconds?: number;
  reps?: string;
  tags: string[]; // e.g., 'back', 'legs', 'jump'
  progressionIds?: string[]; // IDs of exercises that help achieve this difficulty
}

export interface DayPlan {
  dayName: string; // "Lunes", "Martes"...
  warmupIds: string[];
  mainExerciesIds: string[];
  cooldownIds: string[];
}
