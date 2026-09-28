// TODO: заменить на модель Currency из Prisma, когда появится таблица валют
export type Currency = {
  id: string;
  code: string;
  symbol: string;
  minorUnits: number;
  name: string;
  enabled: boolean;
};
