const defaultLocale = 'en-US';

export const { format: numberFormat } = new Intl.NumberFormat(defaultLocale);

export const { format: percentFormat } = new Intl.NumberFormat(defaultLocale, {
  maximumFractionDigits: 2,
});

export const { format: compactNumberFormat } = new Intl.NumberFormat(
  defaultLocale,
  {
    notation: 'compact',
    compactDisplay: 'short',
  },
);
