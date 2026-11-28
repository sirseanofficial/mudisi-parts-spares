export type Category = {
  name: string;
  slug: string;
  icon: string;
  blurb: string;
  examples: string[];
};

export const categories: Category[] = [
  {
    name: 'Engine Parts',
    slug: 'engine-parts',
    icon: 'engine',
    blurb: 'Blocks, heads, pistons, turbos and the sum of a thousand moving parts.',
    examples: [
      'Engine assemblies',
      'Cylinder heads',
      'Pistons & rings',
      'Crankshafts',
      'Turbochargers',
      'Oil pumps',
    ],
  },
  {
    name: 'Brake System',
    slug: 'brake-system',
    icon: 'brake',
    blurb: 'Stop quickly. Stop every time. Discs, pads, chambers, ABS and the hoses that hold it all together.',
    examples: [
      'Brake discs',
      'Brake pads',
      'Brake chambers',
      'Brake valves',
      'Air dryers',
      'ABS parts',
    ],
  },
  {
    name: 'Suspension & Steering',
    slug: 'suspension-steering',
    icon: 'suspension',
    blurb: 'What holds the load, absorbs the road, and keeps the wheels pointed where you asked.',
    examples: [
      'Leaf springs',
      'Shock absorbers',
      'Steering arms',
      'Ball joints',
      'Tie rods',
      'Bushes',
    ],
  },
  {
    name: 'Transmission & Clutch',
    slug: 'transmission-clutch',
    icon: 'gearbox',
    blurb: 'Gearboxes, clutches and shafts — the hardworking bits between the engine and the road.',
    examples: [
      'Gearboxes',
      'Clutch kits',
      'Release bearings',
      'Drive shafts',
      'Universal joints',
    ],
  },
  {
    name: 'Electrical Parts',
    slug: 'electrical-parts',
    icon: 'spark',
    blurb: 'Starters, alternators, sensors and the wiring that keeps a modern truck talking to itself.',
    examples: [
      'Starters',
      'Alternators',
      'Headlamps',
      'Tail lamps',
      'Sensors',
      'Wiring',
    ],
  },
  {
    name: 'Filters & Lubricants',
    slug: 'filters-lubricants',
    icon: 'filter',
    blurb: 'Oil, air, fuel and cabin — the five-minute service that saves a five-figure rebuild.',
    examples: [
      'Oil filters',
      'Fuel filters',
      'Air filters',
      'Cabin filters',
      'Engine oils',
    ],
  },
  {
    name: 'Body Parts & Accessories',
    slug: 'body-accessories',
    icon: 'body',
    blurb: 'Bumpers, mirrors, grilles, panels — the parts that take the first hit and show it the most.',
    examples: [
      'Bumpers',
      'Mirrors',
      'Grilles',
      'Cabin parts',
      'Lights',
      'Panels',
    ],
  },
];

export const homeCategories = categories.filter((c) => c.slug !== 'filters-lubricants');
