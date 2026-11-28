import { business, type Business } from './business';
import { brands } from './brands';

export type Stat = {
  label: string;
  value: number;
  suffix: string;
  prefix?: string;
};

export function getStats(now: Date = new Date(), biz: Business = business): Stat[] {
  const founded = new Date(biz.founded);
  const years = now.getFullYear() - founded.getFullYear() -
    (now < new Date(now.getFullYear(), founded.getMonth(), founded.getDate()) ? 1 : 0);

  const followersK = Math.round(biz.socials.facebook.followers / 1000);

  return [
    { label: 'Years in business', value: years, suffix: '' },
    { label: 'Facebook followers', value: followersK, suffix: 'K+' },
    { label: 'Brands supplied', value: brands.length, suffix: '+' },
    { label: 'Day delivery from SA', value: 5, prefix: '2–', suffix: '' },
  ];
}
