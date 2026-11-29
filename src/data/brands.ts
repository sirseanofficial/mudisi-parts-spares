export type Brand = {
  name: string;
  slug: string;
  tier: 'heavy' | 'light';
};

export const brands: Brand[] = [
  { name: 'Toyota', slug: 'toyota', tier: 'light' },
  { name: 'Volvo', slug: 'volvo', tier: 'heavy' },
  { name: 'Scania', slug: 'scania', tier: 'heavy' },
  { name: 'MAN', slug: 'man', tier: 'heavy' },
  { name: 'Isuzu', slug: 'isuzu', tier: 'light' },
  { name: 'Mercedes-Benz', slug: 'mercedes-benz', tier: 'heavy' },
  { name: 'Hino', slug: 'hino', tier: 'heavy' },
  { name: 'Cummins', slug: 'cummins', tier: 'heavy' },
  { name: 'Ford', slug: 'ford', tier: 'light' },
  { name: 'Isuzu Trucks', slug: 'isuzu-trucks', tier: 'heavy' },
  { name: 'SHACMAN', slug: 'shacman', tier: 'heavy' },
  { name: 'Howo', slug: 'howo', tier: 'heavy' },
  { name: 'Mitsubishi', slug: 'mitsubishi', tier: 'light' },
  { name: 'Dongfeng', slug: 'dongfeng', tier: 'heavy' },
  { name: 'DAF', slug: 'daf', tier: 'heavy' },
  { name: 'Nissan UD', slug: 'nissan-ud', tier: 'heavy' },
  { name: 'Nissan', slug: 'nissan', tier: 'light' },
  { name: 'UD Trucks', slug: 'ud-trucks', tier: 'heavy' },
  { name: 'Eicher', slug: 'eicher', tier: 'heavy' },
];

export const brandsByTier = {
  heavy: brands.filter((b) => b.tier === 'heavy'),
  light: brands.filter((b) => b.tier === 'light'),
};
