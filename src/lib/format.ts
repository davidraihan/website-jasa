const rupiah = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0,
});

const dateId = new Intl.DateTimeFormat('id-ID', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
});

export const formatRupiah = (value: number): string => rupiah.format(value);

export const formatDateId = (timestamp: number): string => dateId.format(new Date(timestamp));
