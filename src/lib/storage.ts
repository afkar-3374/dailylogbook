const STORAGE_KEY = "daily-logbook-entries";

export type LogEntry = Record<string, unknown>;

export function saveEntry(payload: LogEntry): void {
  const stored = localStorage.getItem(STORAGE_KEY);
  const entries: LogEntry[] = stored ? JSON.parse(stored) : [];
  entries.push({ ...payload, _id: crypto.randomUUID(), _at: new Date().toISOString() });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

export function getEntries(): LogEntry[] {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
}

export function exportEntriesAsJson(): string {
  return JSON.stringify(getEntries(), null, 2);
}
