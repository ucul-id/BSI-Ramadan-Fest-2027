import type { DeckData } from '../types/deck';
import { DEFAULT_DECK_DATA } from '../data/defaultDeck';

const DB_NAME = 'bsi-fest-ramadan-2027-cms';
const DB_VERSION = 1;
const STORE_NAME = 'deck_store';
const DATA_KEY = 'active_deck';
const LS_FALLBACK_KEY = 'bsi_fest_ramadan_2027_deck';

function mergeWithDefaultDeck(partial: Partial<DeckData> | null | undefined): DeckData {
  if (!partial || typeof partial !== 'object') {
    return DEFAULT_DECK_DATA;
  }
  return {
    meta: { ...DEFAULT_DECK_DATA.meta, ...(partial.meta ?? {}) },
    hero: {
      ...DEFAULT_DECK_DATA.hero,
      ...(partial.hero ?? {}),
      promos: partial.hero?.promos ?? DEFAULT_DECK_DATA.hero.promos,
    },
    strategy: {
      ...DEFAULT_DECK_DATA.strategy,
      ...(partial.strategy ?? {}),
    },
    benchmark: {
      ...DEFAULT_DECK_DATA.benchmark,
      ...(partial.benchmark ?? {}),
    },
    business: {
      ...DEFAULT_DECK_DATA.business,
      ...(partial.business ?? {}),
    },
    eventPillars: {
      ...DEFAULT_DECK_DATA.eventPillars,
      ...(partial.eventPillars ?? {}),
    },
    talents: {
      ...DEFAULT_DECK_DATA.talents,
      ...(partial.talents ?? {}),
      homelessMedia: {
        ...DEFAULT_DECK_DATA.talents.homelessMedia,
        ...(partial.talents?.homelessMedia ?? {}),
      },
    },
    rundown: {
      ...DEFAULT_DECK_DATA.rundown,
      ...(partial.rundown ?? {}),
      dailyOverview: partial.rundown?.dailyOverview ?? DEFAULT_DECK_DATA.rundown.dailyOverview,
    },
    routing: {
      ...DEFAULT_DECK_DATA.routing,
      ...(partial.routing ?? {}),
    },
    gallery: {
      ...DEFAULT_DECK_DATA.gallery,
      ...(partial.gallery ?? {}),
    },
    masterTimeline: {
      ...DEFAULT_DECK_DATA.masterTimeline,
      ...(partial.masterTimeline ?? {}),
    },
    timeline: {
      ...DEFAULT_DECK_DATA.timeline,
      ...(partial.timeline ?? {}),
    },
  };
}

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB tidak tersedia di browser ini.'));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error('Gagal membuka IndexedDB.'));
  });
}

export async function loadDeckData(): Promise<DeckData> {
  try {
    const db = await openDatabase();
    return await new Promise<DeckData>((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(DATA_KEY);
      req.onsuccess = () => {
        if (req.result && typeof req.result === 'object') {
          resolve(mergeWithDefaultDeck(req.result as Partial<DeckData>));
        } else {
          resolve(DEFAULT_DECK_DATA);
        }
      };
      req.onerror = () => resolve(DEFAULT_DECK_DATA);
    });
  } catch {
    try {
      const raw = localStorage.getItem(LS_FALLBACK_KEY);
      if (raw) {
        return mergeWithDefaultDeck(JSON.parse(raw) as Partial<DeckData>);
      }
    } catch {
      // ignore storage error
    }
    return DEFAULT_DECK_DATA;
  }
}

export async function saveDeckData(data: DeckData): Promise<void> {
  try {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.put(data, DATA_KEY);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch {
    try {
      localStorage.setItem(LS_FALLBACK_KEY, JSON.stringify(data));
    } catch {
      // ignore quota error
    }
  }
}

export async function clearDeckData(): Promise<void> {
  try {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.delete(DATA_KEY);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch {
    // ignore
  }
  try {
    localStorage.removeItem(LS_FALLBACK_KEY);
  } catch {
    // ignore
  }
}

export function readImageFileAsDataUrl(file: File, maxDimension = 1400): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Gagal membaca file gambar.'));
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result) {
        reject(new Error('Format gambar tidak valid.'));
        return;
      }
      const img = new Image();
      img.onload = () => {
        const largest = Math.max(img.width, img.height);
        if (largest <= maxDimension) {
          resolve(result);
          return;
        }
        const scale = maxDimension / largest;
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(result);
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.86));
      };
      img.onerror = () => resolve(result);
      img.src = result;
    };
    reader.readAsDataURL(file);
  });
}

export function exportDeckAsJson(data: DeckData): void {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `bsi-fest-ramadan-2027-backup.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function parseImportedDeckJson(file: File): Promise<DeckData> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Gagal membaca file JSON.'));
    reader.onload = () => {
      try {
        const text = typeof reader.result === 'string' ? reader.result : '';
        const parsed = JSON.parse(text) as Partial<DeckData>;
        if (!parsed.hero || !parsed.strategy || !parsed.routing || !parsed.gallery) {
          reject(new Error('Struktur file JSON tidak sesuai dengan format data BSI Fest 2027.'));
          return;
        }
        resolve(mergeWithDefaultDeck(parsed));
      } catch {
        reject(new Error('File JSON tidak valid atau rusak.'));
      }
    };
    reader.readAsText(file);
  });
}
