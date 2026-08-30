import { ROUTES } from '@/shared/model/routes';

type NavigationItem = {
  to: string;
  label: string;
  icon: string;
  prefetch?: () => Promise<unknown>;
};

export const navigationItems: NavigationItem[] = [
  {
    to: ROUTES.ACCOUNTS,
    label: 'Счета',
    icon: '▣',
    prefetch: () => import('@/pages/accounts/accounts.page'),
  },
  {
    to: ROUTES.RECEIPTS,
    label: 'Чеки',
    icon: '⇄',
    prefetch: () => import('@/pages/receipts/receipts.page'),
  },
  {
    to: ROUTES.SETTINGS,
    label: 'Настройки',
    icon: '⚙',
    prefetch: () => import('@/pages/settings/settings.page'),
  },
];
