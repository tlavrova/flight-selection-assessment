/** 380 → "6h 20m". */
export function formatDuration(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return rest === 0 ? `${hours}h` : `${hours}h ${rest}m`;
}

/** [] → "Nonstop", ["DEN"] → "1 stop · DEN". */
export function formatStops(stops: readonly string[]): string {
  if (stops.length === 0) {
    return 'Nonstop';
  }
  const label = stops.length === 1 ? 'stop' : 'stops';
  return `${stops.length} ${label} · ${stops.join(', ')}`;
}
