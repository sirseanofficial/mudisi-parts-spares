export type Brand = {
  name: string;
  slug: string;
  tier: 'heavy' | 'light';
};

export const brands: Brand[] = [
  { name: 'Volvo', slug: 'volvo', tier: 'heavy' },
  { name: 'Scania', slug: 'scania', tier: 'heavy' },
  { name: 'MAN', slug: 'man', tier: 'heavy' },
  { name: 'Mercedes-Benz', slug: 'mercedes-benz', tier: 'heavy' },
  { name: 'Hino', slug: 'hino', tier: 'heavy' },
  { name: 'Cummins', slug: 'cummins', tier: 'heavy' },
  { name: 'Isuzu Trucks', slug: 'isuzu-trucks', tier: 'heavy' },
  { name: 'SHACMAN', slug: 'shacman', tier: 'heavy' },
  { name: 'Howo', slug: 'howo', tier: 'heavy' },
  { name: 'Dongfeng', slug: 'dongfeng', tier: 'heavy' },
  { name: 'DAF', slug: 'daf', tier: 'heavy' },
  { name: 'Nissan UD', slug: 'nissan-ud', tier: 'heavy' },
  { name: 'UD Trucks', slug: 'ud-trucks', tier: 'heavy' },
  { name: 'Eicher', slug: 'eicher', tier: 'heavy' },
  { name: 'Toyota', slug: 'toyota', tier: 'light' },
  { name: 'Isuzu', slug: 'isuzu', tier: 'light' },
  { name: 'Ford', slug: 'ford', tier: 'light' },
  { name: 'Mitsubishi', slug: 'mitsubishi', tier: 'light' },
  { name: 'Nissan', slug: 'nissan', tier: 'light' },
];

export const brandsByTier = {
  heavy: brands.filter((b) => b.tier === 'heavy'),
  light: brands.filter((b) => b.tier === 'light'),
};
