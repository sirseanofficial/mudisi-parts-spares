export const business = {
  tradingName: 'Mudisi Parts & Spares',
  legalName: 'Motrivo Chacks Automotive (Private) Limited',
  tagline: 'Your Trusted Auto Parts Import Partner',
  strapline: 'Quality parts. Trusted service. Every time.',

  phoneDisplay: '+263 78 392 5536',
  phoneDial: '+263783925536',
  whatsappLink: 'https://wa.me/263783925536',
  whatsappGroupLink: 'https://chat.whatsapp.com/LP1qwqUR32r0fESbhINGaW',
  email: 'mudisiwe@gmail.com',

  address: {
    street: '10 Glen Carron Avenue',
    suburb: 'Highlands',
    city: 'Harare',
    country: 'Zimbabwe',
    full: '10 Glen Carron Avenue, Highlands, Harare, Zimbabwe',
    geo: {
      lat: -17.80,
      lng: 31.08,
    },
  },

  hours: {
    weekdays: 'Mon–Fri · 08:00–17:00',
    saturday: 'Sat · 08:00–13:00',
    sunday: 'Sun · Closed',
  },

  founded: '1997-12-03',
  tin: '20002475833',

  socials: {
    facebook: {
      handle: 'MudisiPartsSpares',
      url: 'https://www.facebook.com/MudisiPartsSpares/',
      followers: 73000,
    },
    instagram: {
      handle: 'mudisi_parts_spares',
      url: 'https://www.instagram.com/mudisi_parts_spares/',
      followers: 1373,
    },
    tiktok: {
      handle: 'mudisi_parts_spares',
      url: 'https://www.tiktok.com/@mudisi_parts_spares',
      followers: 4496,
    },
  },

  operations: {
    sourcing: 'South Africa',
    deliveryDays: '2–5 working days',
    minOrderUSD: 100,
  },
} as const;

export type Business = typeof business;
