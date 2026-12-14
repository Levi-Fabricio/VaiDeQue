import { type BudgetId, type PassengersId, type QuizAnswers } from '../data/quiz';
import { allVehicles, type Vehicle } from '../data/vehicles';

export interface RankedVehicle {
  vehicle: Vehicle;
  matchPercent: number;
  reasons: string[];
}

export interface RecommendationOutcome {
  ranked: RankedVehicle[];
  emptyReason: string | null;
}

const budgetCaps: Record<BudgetId, number> = {
  up_to_10k: 10000,
  up_to_25k: 25000,
  up_to_90k: 90000,
  above_90k: Number.POSITIVE_INFINITY,
};

const passengerMinimums: Record<PassengersId, number> = {
  one: 1,
  two: 2,
  three_four: 3,
  five: 5,
};

function distanceScore(vehicle: Vehicle, answers: QuizAnswers): number {
  if (answers.distance === 'very_short') {
    if (vehicle.category === 'bike_eletrica') return 26;
    if (vehicle.category === 'moto') return 18;
    return 8;
  }
  if (answers.distance === 'short') {
    if (vehicle.category === 'bike_eletrica') return 24;
    if (vehicle.category === 'moto') return 20;
    return 12;
  }
  if (answers.distance === 'medium') {
    if (vehicle.category === 'moto') return 24;
    if (vehicle.category === 'carro') return 20;
    return vehicle.priceBrl >= 12000 ? 18 : 12;
  }
  if (!vehicle.highwayCapable) return 0;
  return vehicle.category === 'carro' ? 25 : 18;
}

function challengeScore(vehicle: Vehicle, answers: QuizAnswers): number {
  if (answers.challenge === 'parking') return vehicle.parkingScore * 6;
  if (answers.challenge === 'cargo') return vehicle.cargoScore * 6;
  if (answers.challenge === 'weather') {
    if (vehicle.category === 'carro') return 30;
    if (vehicle.category === 'moto') return 12;
    return 6;
  }
  return vehicle.economyScore * 6;
}

function buildReasons(vehicle: Vehicle, answers: QuizAnswers): string[] {
  const reasons: string[] = [];

  if (answers.budget !== 'above_90k') {
    reasons.push(`Cabe no orçamento (${vehicle.priceLabel})`);
  } else {
    reasons.push(`Faixa de ${vehicle.priceLabel}`);
  }

  reasons.push(
    vehicle.seats === 1 ? 'Ideal para deslocamento individual' : `Comporta até ${vehicle.seats} pessoas`,
  );

  if (answers.challenge === 'parking' && vehicle.parkingScore >= 4) {
    reasons.push('Muito fácil de estacionar');
  } else if (answers.challenge === 'cargo' && vehicle.cargoScore >= 4) {
    reasons.push('Bom espaço para compras e bagagem');
  } else if (answers.challenge === 'weather' && vehicle.category === 'carro') {
    reasons.push('Cabine fechada contra chuva e calor');
  } else if (answers.challenge === 'economy' && vehicle.economyScore >= 4) {
    reasons.push('Baixo custo por quilômetro');
  } else {
    reasons.push(vehicle.rangeOrEconomy);
  }

  return reasons;
}

function describeEmptyReason(answers: QuizAnswers): string {
  const maxBudget = budgetCaps[answers.budget];
  const minSeats = passengerMinimums[answers.passengers];

  if (answers.categoryPreference === 'bike_eletrica' && minSeats > 1) {
    return 'Bicicletas elétricas levam apenas 1 pessoa. Ajuste o número de ocupantes ou inclua motos e carros.';
  }
  if (answers.categoryPreference === 'moto' && minSeats > 2) {
    return 'Motos comportam no máximo 2 pessoas. Para 3 ou mais ocupantes, considere carros.';
  }
  if (answers.categoryPreference === 'bike_eletrica' && answers.distance === 'long') {
    return 'Para trajetos longos ou com rodovia (35+ km/dia), recomendamos considerar motos ou carros.';
  }
  if (maxBudget <= 25000 && minSeats > 2) {
    return 'Com orçamento de até R$ 25.000 não há veículos no catálogo para 3 ou mais pessoas.';
  }
  if (answers.categoryPreference === 'carro' && maxBudget < 74500) {
    return 'Os carros do catálogo partem de R$ 74.500. Aumente o orçamento ou inclua motos e bikes elétricas.';
  }
  if (minSeats === 5 && maxBudget < 74500) {
    return 'Veículos para 5 pessoas partem de R$ 74.500 no catálogo.';
  }
  return 'Nenhum veículo do catálogo atende a todas as restrições combinadas. Revise suas respostas.';
}

/** Filtra por orçamento, lotação e categoria, ordenando por compatibilidade. */
export function recommendVehicles(answers: QuizAnswers): RecommendationOutcome {
  const maxBudget = budgetCaps[answers.budget];
  const minSeats = passengerMinimums[answers.passengers];

  const eligible = allVehicles.filter(vehicle => {
    if (vehicle.priceBrl > maxBudget) return false;
    if (vehicle.seats < minSeats) return false;
    if (answers.categoryPreference !== 'all' && vehicle.category !== answers.categoryPreference) {
      return false;
    }
    if (answers.distance === 'long' && !vehicle.highwayCapable) {
      return false;
    }
    return true;
  });

  if (eligible.length === 0) {
    return { ranked: [], emptyReason: describeEmptyReason(answers) };
  }

  const scored = eligible
    .map(vehicle => {
      const rawScore = 40 + distanceScore(vehicle, answers) + challengeScore(vehicle, answers);
      const matchPercent = Math.min(98, Math.max(60, rawScore));
      return {
        vehicle,
        matchPercent,
        reasons: buildReasons(vehicle, answers),
      };
    })
    .sort((a, b) => b.matchPercent - a.matchPercent || a.vehicle.priceBrl - b.vehicle.priceBrl);

  return { ranked: scored, emptyReason: null };
}
