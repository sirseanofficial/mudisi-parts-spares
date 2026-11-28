export const toyotaModels = [
  'Hilux (all models)',
  'Fortuner (all models)',
  'Land Cruiser 70 Series',
  'Land Cruiser 200 Series',
  'Land Cruiser Prado',
  'Hiace (all models)',
  'Corolla',
  'Dyna',
];

export const vehicleModelsByBrand: Record<string, string[]> = {
  Toyota: toyotaModels,
  Volvo: ['FH', 'FM', 'FMX', 'FE', 'FL'],
  Scania: ['R-Series', 'S-Series', 'P-Series', 'G-Series', 'L-Series'],
  MAN: ['TGX', 'TGS', 'TGM', 'TGL'],
  'Mercedes-Benz': ['Actros', 'Arocs', 'Atego', 'Axor', 'Sprinter'],
  Hino: ['300 Series', '500 Series', '700 Series'],
  Cummins: ['ISB', 'ISC', 'ISL', 'ISX', 'X15'],
  'Isuzu Trucks': ['N-Series', 'F-Series', 'C-Series'],
  SHACMAN: ['X3000', 'F3000', 'M3000', 'H3000'],
  Howo: ['A7', 'T5G', 'T7H'],
  Dongfeng: ['KL', 'KX', 'KR'],
  DAF: ['XF', 'CF', 'LF'],
  'Nissan UD': ['Quon', 'Condor', 'Croner'],
  'UD Trucks': ['Quester', 'Kuzer', 'Quon'],
  Eicher: ['Pro 2000', 'Pro 3000', 'Pro 5000', 'Pro 6000'],
  Isuzu: ['D-Max', 'MU-X', 'KB'],
  Ford: ['Ranger', 'Everest', 'Transit', 'F-150'],
  Mitsubishi: ['Triton', 'Pajero', 'Pajero Sport', 'L200', 'Fuso'],
  Nissan: ['Navara', 'Patrol', 'NP200', 'NP300'],
};

export const brandNamesForForm = Object.keys(vehicleModelsByBrand);
