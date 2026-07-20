export type taxBracket = {
  min: number;
  max: number;
  tax: number;
};

export const personalyTaxBrackets: taxBracket[] = [
  {
    min: 0,
    max: 40000,
    tax: 0,
  },

  {
    min: 40000,
    max: 55000,
    tax: 0.10,
  },

  {
    min: 55000,
    max: 70000,
    tax: 0.15,
  },

  {
    min: 70000,
    max: 200000,
    tax: 0.20,
  },

  {
    min: 200000,
    max: 400000,
    tax: 0.225,
  },

  {
    min: 400000,
    max: 1200000,
    tax: 0.25,
  },

  {
    min: 1200000,
    max: Infinity,
    tax: 0.275,
  },
];

export const companyTax: taxBracket = {
  min: Infinity,
  max: Infinity,
  tax: 0.225,
};

export const formatNum = (n: number | undefined) => n && new Intl.NumberFormat().format(n);