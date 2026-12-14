import type { VehicleCategory } from './vehicles';

export type BudgetId = 'up_to_10k' | 'up_to_25k' | 'up_to_90k' | 'above_90k';
export type PassengersId = 'one' | 'two' | 'three_plus';
export type DistanceId = 'short' | 'medium' | 'long';
export type ChallengeId = 'parking' | 'cargo' | 'economy';
export type CategoryPreferenceId = 'all' | VehicleCategory;

export interface QuizAnswers {
  budget: BudgetId;
  passengers: PassengersId;
  distance: DistanceId;
  challenge: ChallengeId;
  categoryPreference: CategoryPreferenceId;
}

export interface QuizOption<T extends string = string> {
  id: T;
  label: string;
}

export interface QuizQuestion<K extends keyof QuizAnswers = keyof QuizAnswers> {
  key: K;
  title: string;
  options: readonly QuizOption<QuizAnswers[K]>[];
}

export const quizQuestions: readonly QuizQuestion[] = [
  {
    key: 'budget',
    title: 'Qual é o seu orçamento aproximado?',
    options: [
      { id: 'up_to_10k', label: 'Até R$ 10.000' },
      { id: 'up_to_25k', label: 'Até R$ 25.000' },
      { id: 'up_to_90k', label: 'Até R$ 90.000' },
      { id: 'above_90k', label: 'Acima de R$ 90.000' },
    ],
  },
  {
    key: 'passengers',
    title: 'Quantas pessoas vão com você no dia a dia?',
    options: [
      { id: 'one', label: 'Só eu (1 pessoa)' },
      { id: 'two', label: 'Eu e mais 1 pessoa (2 lugares)' },
      { id: 'three_plus', label: '3 ou mais pessoas' },
    ],
  },
  {
    key: 'distance',
    title: 'Qual é a distância média dos seus trajetos?',
    options: [
      { id: 'short', label: 'Curtos no bairro (até 10 km/dia)' },
      { id: 'medium', label: 'Médios na cidade (10 a 30 km/dia)' },
      { id: 'long', label: 'Longos ou com rodovia (30+ km/dia)' },
    ],
  },
  {
    key: 'challenge',
    title: 'Qual é a sua principal dificuldade hoje?',
    options: [
      { id: 'parking', label: 'Trânsito pesado e falta de vaga' },
      { id: 'cargo', label: 'Levar compras, mochila ou bagagem' },
      { id: 'economy', label: 'Gasto alto com combustível e manutenção' },
    ],
  },
  {
    key: 'categoryPreference',
    title: 'Quais veículos quer considerar?',
    options: [
      { id: 'all', label: 'Todos (carros, motos e bikes elétricas)' },
      { id: 'carro', label: 'Só carros' },
      { id: 'moto', label: 'Só motos' },
      { id: 'bike_eletrica', label: 'Só bicicletas elétricas' },
    ],
  },
];

/** Verifica se todas as respostas obrigatórias do quiz foram preenchidas. */
export function isQuizComplete(value: Partial<QuizAnswers>): value is QuizAnswers {
  return Boolean(
    value.budget &&
      value.passengers &&
      value.distance &&
      value.challenge &&
      value.categoryPreference,
  );
}
