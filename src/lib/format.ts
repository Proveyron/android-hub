export function formatBytes(bytes: number): string {
  if (!bytes) return '-';
  const mb = bytes / (1024 * 1024);
  if (mb >= 0.95) {
    const value = mb >= 10 ? Math.round(mb) : Number(mb.toFixed(1));
    return `${value.toLocaleString('pt-BR')} MB`;
  }
  const kb = bytes / 1024;
  const value = kb >= 10 ? Math.round(kb) : Number(kb.toFixed(1));
  return `${value.toLocaleString('pt-BR')} KB`;
}

export function formatDate(iso: string): string {
  if (!iso) return '-';
  const date = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat('pt-BR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })
    .format(date)
    .replace('.', '');
}

export function formatCount(count: number): string {
  if (count < 1000) return `${count}`;
  return new Intl.NumberFormat('pt-BR', { notation: 'compact', maximumFractionDigits: 1 }).format(
    count,
  );
}

export function plural(count: number, singular: string, pluralForm?: string): string {
  return count === 1 ? singular : (pluralForm ?? `${singular}s`);
}
