// Training hour targets for instructor certification
export const TRAINING_TARGETS = {
  reformer: {
    personal_practice: 22,
    observation: 5,
    total: 27,
  },
  mat: {
    personal_practice: 12,
    observation: 3,
    total: 15,
  },
  chair: {
    personal_practice: 12,
    observation: 3,
    total: 15,
  },
} as const;

export const GRAND_TOTAL_TARGET = 57; // 27 + 15 + 15

export const EQUIPMENT_LABELS = {
  reformer: 'Reformer',
  mat: 'Mat',
  chair: 'Chair',
} as const;

export const CATEGORY_LABELS = {
  personal_practice: 'Personal Practice',
  observation: 'Observation',
} as const;

export type Equipment = keyof typeof TRAINING_TARGETS;
export type Category = keyof typeof CATEGORY_LABELS;
