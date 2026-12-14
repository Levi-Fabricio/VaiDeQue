export const vehicles = {
  carro: { name: 'Fiat Mobi', kind: 'Carro', detail: 'Compacto para deslocamentos urbanos com espaço para passageiros.', url: 'https://mobi.fiat.com.br/' },
  moto: { name: 'Honda CG 160', kind: 'Moto', detail: 'Motocicleta urbana para quem costuma se deslocar sozinho.', url: 'https://www.honda.com.br/motos/' },
};
export type VehicleId = keyof typeof vehicles;
export function isVehicleId(value: unknown): value is VehicleId {
  return value === 'carro' || value === 'moto';
}
