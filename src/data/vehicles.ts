import catalog from './catalog.json';
import type { ImageSourcePropType } from 'react-native';

export type VehicleCategory = 'carro' | 'moto' | 'bike_eletrica';

export interface Vehicle {
  id: string;
  name: string;
  kind: 'Carro' | 'Moto' | 'Bicicleta Elétrica';
  category: VehicleCategory;
  image: ImageSourcePropType;
  priceBrl: number;
  priceLabel: string;
  seats: number;
  rangeOrEconomy: string;
  parkingScore: number;
  cargoScore: number;
  economyScore: number;
  highwayCapable: boolean;
  highlight: string;
  detail: string;
  url: string;
}

const vehicleList: readonly Vehicle[] = [
  {
    id: 'caloi-mobylete-eletrica',
    name: 'Caloi Mobylete Elétrica',
    kind: 'Bicicleta Elétrica',
    category: 'bike_eletrica',
    image: require('../../assets/vehicles/caloi-mobylete-eletrica.jpg'),
    priceBrl: 7490,
    priceLabel: 'R$ 7.490',
    seats: 1,
    rangeOrEconomy: 'Autonomia de até 30 km',
    parkingScore: 5,
    cargoScore: 2,
    economyScore: 5,
    highwayCapable: false,
    highlight: 'Compacta, ágil e dispensa CNH para trajetos curtos no bairro.',
    detail:
      'Bicicleta elétrica urbana muito popular no Brasil para deslocamentos curtos. Fácil de guardar e estacionar, com custo mínimo de recarga.',
    url: 'https://www.caloi.com/',
  },
  {
    id: 'sense-breeze',
    name: 'Sense Breeze',
    kind: 'Bicicleta Elétrica',
    category: 'bike_eletrica',
    image: require('../../assets/vehicles/sense-breeze.jpg'),
    priceBrl: 8990,
    priceLabel: 'R$ 8.990',
    seats: 1,
    rangeOrEconomy: 'Autonomia de até 50 km',
    parkingScore: 5,
    cargoScore: 3,
    economyScore: 5,
    highwayCapable: false,
    highlight: 'Pedal assistido leve com ótima autonomia para uso urbano diário.',
    detail:
      'Uma das e-bikes urbanas mais procuradas do mercado nacional, com quadro confortável, bateria removível e excelente eficiência energética.',
    url: 'https://sensebike.com.br/',
  },
  {
    id: 'lev-ebike-cruiser',
    name: 'Lev E-Bike Cruiser',
    kind: 'Bicicleta Elétrica',
    category: 'bike_eletrica',
    image: require('../../assets/vehicles/lev-ebike-cruiser.jpg'),
    priceBrl: 9490,
    priceLabel: 'R$ 9.490',
    seats: 1,
    rangeOrEconomy: 'Autonomia de até 45 km',
    parkingScore: 5,
    cargoScore: 3,
    economyScore: 5,
    highwayCapable: false,
    highlight: 'Sucesso nas cidades brasileiras com visual urbano e cesta opcional.',
    detail:
      'Modelo elétrico amplamente adotado em grandes centros urbanos para ir ao trabalho sem enfrentar trânsito ou pagar estacionamento.',
    url: 'https://www.golev.com.br/',
  },
  {
    id: 'caloi-evibe-city-tour',
    name: 'Caloi E-Vibe City Tour',
    kind: 'Bicicleta Elétrica',
    category: 'bike_eletrica',
    image: require('../../assets/vehicles/caloi-evibe-city-tour.jpg'),
    priceBrl: 12990,
    priceLabel: 'R$ 12.990',
    seats: 1,
    rangeOrEconomy: 'Autonomia de até 60 km',
    parkingScore: 5,
    cargoScore: 4,
    economyScore: 5,
    highwayCapable: false,
    highlight: 'Bagageiro traseiro e maior autonomia para trajetos urbanos médios.',
    detail:
      'Bicicleta elétrica com foco em mobilidade diária confortável, preparada para alforjes ou mochila e trechos mais longos na cidade.',
    url: 'https://www.caloi.com/',
  },
  {
    id: 'honda-biz-125',
    name: 'Honda Biz 125',
    kind: 'Moto',
    category: 'moto',
    image: require('../../assets/vehicles/honda-biz-125.jpg'),
    priceBrl: 14900,
    priceLabel: 'R$ 14.900',
    seats: 2,
    rangeOrEconomy: 'Consumo médio de 45 km/l',
    parkingScore: 4,
    cargoScore: 3,
    economyScore: 5,
    highwayCapable: true,
    highlight: 'Econômica, câmbio semiautomático e espaço interno sob o banco.',
    detail:
      'Motocicleta urbana prática para uma ou duas pessoas, com compartimento sob o assento que ajuda a levar pequenas compras ou capacete.',
    url: 'https://www.honda.com.br/motos/',
  },
  {
    id: 'honda-cg-160',
    name: 'Honda CG 160 Fan',
    kind: 'Moto',
    category: 'moto',
    image: require('../../assets/vehicles/honda-cg-160.jpg'),
    priceBrl: 17500,
    priceLabel: 'R$ 17.500',
    seats: 2,
    rangeOrEconomy: 'Consumo médio de 35 km/l',
    parkingScore: 4,
    cargoScore: 2,
    economyScore: 4,
    highwayCapable: true,
    highlight: 'Robusta, manutenção barata e pronta para cidade ou rodovia.',
    detail:
      'A moto mais vendida do país para quem busca agilidade no trânsito, baixo custo por quilômetro e facilidade de revenda.',
    url: 'https://www.honda.com.br/motos/',
  },
  {
    id: 'yamaha-nmax-160',
    name: 'Yamaha NMax 160',
    kind: 'Moto',
    category: 'moto',
    image: require('../../assets/vehicles/yamaha-nmax-160.jpg'),
    priceBrl: 21800,
    priceLabel: 'R$ 21.800',
    seats: 2,
    rangeOrEconomy: 'Consumo médio de 38 km/l',
    parkingScore: 4,
    cargoScore: 4,
    economyScore: 4,
    highwayCapable: true,
    highlight: 'Scooter confortável com freios ABS e amplo baú sob o banco.',
    detail:
      'Scooter automática ideal para deslocamentos médios e longos com garupa, protegendo melhor contra respingos e oferecendo ótimo espaço interno.',
    url: 'https://www.yamaha-motor.com.br/',
  },
  {
    id: 'renault-kwid-zen',
    name: 'Renault Kwid Zen',
    kind: 'Carro',
    category: 'carro',
    image: require('../../assets/vehicles/renault-kwid-zen.jpg'),
    priceBrl: 74500,
    priceLabel: 'R$ 74.500',
    seats: 5,
    rangeOrEconomy: 'Consumo urbano de 15,3 km/l',
    parkingScore: 3,
    cargoScore: 4,
    economyScore: 4,
    highwayCapable: true,
    highlight: 'Subcompacto econômico com porta-malas de 290 litros e 5 lugares.',
    detail:
      'Um dos carros mais econômicos do Brasil, fácil de encaixar em vagas apertadas e com espaço suficiente para família e compras.',
    url: 'https://www.renault.com.br/veiculos-de-passeio/kwid.html',
  },
  {
    id: 'fiat-mobi-like',
    name: 'Fiat Mobi Like',
    kind: 'Carro',
    category: 'carro',
    image: require('../../assets/vehicles/fiat-mobi-like.jpg'),
    priceBrl: 74990,
    priceLabel: 'R$ 74.990',
    seats: 5,
    rangeOrEconomy: 'Consumo urbano de 13,5 km/l',
    parkingScore: 3,
    cargoScore: 4,
    economyScore: 3,
    highwayCapable: true,
    highlight: 'Compacto urbano ágil para 5 ocupantes com manutenção acessível.',
    detail:
      'Hatch compacto pensado para o trânsito diário, oferecendo conforto com ar-condicionado, direção leve e facilidade para manobrar.',
    url: 'https://mobi.fiat.com.br/',
  },
  {
    id: 'hyundai-hb20-sense',
    name: 'Hyundai HB20 Sense',
    kind: 'Carro',
    category: 'carro',
    image: require('../../assets/vehicles/hyundai-hb20-sense.jpg'),
    priceBrl: 88990,
    priceLabel: 'R$ 88.990',
    seats: 5,
    rangeOrEconomy: 'Consumo urbano de 13,0 km/l',
    parkingScore: 2,
    cargoScore: 5,
    economyScore: 3,
    highwayCapable: true,
    highlight: 'Mais conforto em rodovias e porta-malas de 300 litros.',
    detail:
      'Hatch completo para quem roda trechos mais longos ou viaja com frequência levando passageiros e bagagens com estabilidade.',
    url: 'https://www.hyundai.com.br/',
  },
  {
    id: 'byd-dolphin-mini',
    name: 'BYD Dolphin Mini',
    kind: 'Carro',
    category: 'carro',
    image: require('../../assets/vehicles/byd-dolphin-mini.jpg'),
    priceBrl: 115800,
    priceLabel: 'R$ 115.800',
    seats: 4,
    rangeOrEconomy: '100% elétrico · autonomia de 280 km',
    parkingScore: 3,
    cargoScore: 4,
    economyScore: 5,
    highwayCapable: true,
    highlight: 'Zero combustível, silêncio no trânsito e ótimo pacote urbano.',
    detail:
      'Compacto 100% elétrico ideal para quem quer cortar gastos com gasolina no dia a dia mantendo conforto para até 4 pessoas.',
    url: 'https://www.byd.com/br',
  },
];


const additionalImages: Record<string, ImageSourcePropType> = {
  'fiat-uno': require('../../assets/vehicles/fiat-uno.jpg'),
  'volkswagen-up': require('../../assets/vehicles/volkswagen-up.jpg'),
  'toyota-etios': require('../../assets/vehicles/toyota-etios.jpg'),
  'chevrolet-onix': require('../../assets/vehicles/hyundai-hb20-sense.jpg'),
  'ford-ka': require('../../assets/vehicles/fiat-mobi-like.jpg'),
  'nissan-march': require('../../assets/vehicles/renault-kwid-zen.jpg'),
  'peugeot-208': require('../../assets/vehicles/byd-dolphin-mini.jpg'),
  'chevrolet-spin': require('../../assets/vehicles/toyota-etios.jpg'),
  'citroen-grand-c4-picasso': require('../../assets/vehicles/renault-kwid-zen.jpg'),
  'volkswagen-tiguan-allspace': require('../../assets/vehicles/hyundai-hb20-sense.jpg'),
  'honda-fit': require('../../assets/vehicles/toyota-etios.jpg'),
  'renault-duster': require('../../assets/vehicles/renault-kwid-zen.jpg'),
  'jeep-renegade': require('../../assets/vehicles/hyundai-hb20-sense.jpg'),
  'toyota-corolla': require('../../assets/vehicles/hyundai-hb20-sense.jpg'),
  'honda-civic': require('../../assets/vehicles/hyundai-hb20-sense.jpg'),
  'fiat-cronos': require('../../assets/vehicles/fiat-mobi-like.jpg'),
  'nissan-versa': require('../../assets/vehicles/toyota-etios.jpg'),
  'honda-pcx-160': require('../../assets/vehicles/yamaha-nmax-160.jpg'),
  'honda-elite-125': require('../../assets/vehicles/yamaha-nmax-160.jpg'),
  'yamaha-fluo-125': require('../../assets/vehicles/yamaha-nmax-160.jpg'),
  'haojue-lindy-125': require('../../assets/vehicles/yamaha-nmax-160.jpg'),
  'suzuki-burgman-i': require('../../assets/vehicles/yamaha-nmax-160.jpg'),
  'honda-pop-110i': require('../../assets/vehicles/honda-biz-125.jpg'),
  'e-vibe-rush': require('../../assets/vehicles/sense-breeze.jpg'),
  'e-vibe-explorer': require('../../assets/vehicles/caloi-evibe-city-tour.jpg'),
};

const categoryFallbackImages: Record<VehicleCategory, ImageSourcePropType> = {
  carro: require('../../assets/vehicles/hyundai-hb20-sense.jpg'),
  moto: require('../../assets/vehicles/honda-cg-160.jpg'),
  bike_eletrica: require('../../assets/vehicles/caloi-evibe-city-tour.jpg'),
};

const additionalVehicles = catalog.map((item): Vehicle => {
  const category = item.kind === 'Carro' ? 'carro' : item.kind === 'Moto' ? 'moto' : 'bike_eletrica';
  return {
    id: item.id,
    name: item.name,
    kind: category === 'bike_eletrica' ? 'Bicicleta Elétrica' : category === 'moto' ? 'Moto' : 'Carro',
    category,
    image: additionalImages[item.id] ?? categoryFallbackImages[category],
    priceBrl: item.price,
    priceLabel: item.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }) + ' · ' + item.source,
    seats: item.seats,
    rangeOrEconomy: item.detail,
    parkingScore: category === 'carro' ? 2 : 5,
    cargoScore: item.use === 'familia' ? 5 : category === 'carro' ? 4 : 1,
    economyScore: category === 'bike_eletrica' ? 5 : category === 'moto' ? 4 : 2,
    highwayCapable: category === 'carro' || (category === 'moto' && item.use === 'estrada'),
    highlight: item.detail,
    detail: item.detail,
    url: item.url,
  };
});
export const allVehicles: readonly Vehicle[] = [...vehicleList, ...additionalVehicles];

export const vehicles: Record<string, Vehicle> = Object.fromEntries(
  allVehicles.map(vehicle => [vehicle.id, vehicle]),
);



export type VehicleId = string;

/** Verifica se um valor corresponde a um identificador válido do catálogo. */
export function isVehicleId(value: unknown): value is VehicleId {
  return typeof value === 'string' && Object.hasOwn(vehicles, value);
}
