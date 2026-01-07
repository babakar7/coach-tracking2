import { Equipment, Category } from './constants';

export interface Coach {
  id: string;
  name: string;
  created_at: string;
}

export interface TrainingEntry {
  id: string;
  coach_id: string;
  date: string;
  hours: number;
  category: Category;
  equipment: Equipment;
  created_at: string;
  updated_at: string;
}

export interface TrainingStats {
  reformer: {
    personal_practice: number;
    observation: number;
    total: number;
  };
  mat: {
    personal_practice: number;
    observation: number;
    total: number;
  };
  chair: {
    personal_practice: number;
    observation: number;
    total: number;
  };
  grandTotal: number;
}
