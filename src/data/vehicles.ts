import catalog from './catalog.json';

export const vehicles = catalog;
export const vehicleById = new Map(vehicles.map(vehicle => [vehicle.id, vehicle]));
export const formatPrice = (value: number) => 'R$ ' + value.toLocaleString('pt-BR');

export const questions = [
  { title: 'Qual é o seu orçamento máximo?', options: ['R$ 6 mil', 'R$ 10 mil', 'R$ 20 mil', 'R$ 40 mil', 'R$ 70 mil', 'R$ 100 mil', 'R$ 160 mil'] },
  { title: 'Quantas pessoas viajam, contando você?', options: ['1', '2', '3', '4', '5', '6', '7'] },
  { title: 'Quais veículos quer considerar?', options: ['Todas as categorias', 'Carro', 'Moto', 'Bicicleta elétrica'] },
  { title: 'Como é o seu trajeto habitual?', options: ['Cidade', 'Viagens em estrada', 'Pisos variados', 'Deslocamentos da família'] },
  { title: 'Qual dificuldade pesa mais na escolha?', options: ['Estacionar', 'Custo de compra', 'Levar pessoas e bagagem', 'Enfrentar pisos irregulares'] },
];
const budgets = [6000, 10000, 20000, 40000, 70000, 100000, 160000];
const uses = ['cidade', 'estrada', 'misto', 'familia'];

export function recommend(answers: number[]) {
  if (questions.some((q, i) => !Number.isInteger(answers[i]) || answers[i] < 0 || answers[i] >= q.options.length)) return [];
  const [budget, seats, category, use, difficulty] = answers;
  const eligible = vehicles.filter(v => v.price <= budgets[budget] && v.seats >= seats + 1 &&
    (category === 0 || v.kind === questions[2].options[category]));
  function score(v: typeof vehicles[number]) {
    const route = v.use === uses[use] ? 2 : 0;
    switch (difficulty) {
      case 0: return route + (v.kind === 'Bicicleta elétrica' ? 3 : v.kind === 'Moto' ? 2 : 0);
      case 1: return route + 3 * (1 - v.price / budgets[budget]);
      case 2: return route + (v.use === 'familia' ? 3 : v.kind === 'Carro' ? 2 : 0);
      default: return route + (v.use === 'misto' ? 3 : 0);
    }
  }
  return eligible.sort((a, b) => score(b) - score(a) || a.price - b.price || a.id.localeCompare(b.id)).map(v => v.id);
}

export function resultIds(value: unknown) {
  if (typeof value !== 'string') return [];
  const legacy: Record<string, string> = { carro: 'fiat-mobi', moto: 'honda-cg-160' };
  return [...new Set(value.split(',').map(id => legacy[id] ?? id).filter(id => vehicleById.has(id)))];
}
