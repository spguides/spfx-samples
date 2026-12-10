// A tiny lifecycle logger: every event goes to the browser console AND to a list
// the React panel shows. Entries are kept in sessionStorage, so the events of a
// web part that was already disposed are still visible after you add it again.

export interface ILifecycleEntry {
  step: number;
  time: string;   // hh:mm:ss.mmm
  source: 'WebPart' | 'React';
  name: string;
  detail?: string;
  repeat?: number; // same event fired again right after itself (e.g. onBeforeSerialize)
}

const STORAGE_KEY = 'spgLifecycleLog';
type Listener = (entries: ILifecycleEntry[]) => void;
const listeners: Listener[] = [];

function readAll(): ILifecycleEntry[] {
  try {
    return JSON.parse(sessionStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
}

function timeStamp(): string {
  const d = new Date();
  const pad = (n: number, len: number = 2): string => ('000' + n).slice(-len);
  return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}.${pad(d.getMilliseconds(), 3)}`;
}

export function logEvent(source: ILifecycleEntry['source'], name: string, detail?: string): void {
  const entries = readAll();
  const last = entries[entries.length - 1];
  if (last && last.source === source && last.name === name && last.detail === detail) {
    last.repeat = (last.repeat || 1) + 1;
    last.time = timeStamp();
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    listeners.forEach(listener => listener(entries));
    return; // keep the console quiet for repeats too
  }
  const entry: ILifecycleEntry = { step: entries.length + 1, time: timeStamp(), source, name, detail };
  entries.push(entry);
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(entries));

  console.log(`[SPG lifecycle] #${entry.step} ${entry.time} ${source}.${name}${detail ? ' - ' + detail : ''}`);
  listeners.forEach(listener => listener(entries));
}

export function getEntries(): ILifecycleEntry[] {
  return readAll();
}

export function clearEntries(): void {
  sessionStorage.removeItem(STORAGE_KEY);
  listeners.forEach(listener => listener([]));
}

export function subscribe(listener: Listener): () => void {
  listeners.push(listener);
  return () => {
    const i = listeners.indexOf(listener);
    if (i >= 0) {
      listeners.splice(i, 1);
    }
  };
}
