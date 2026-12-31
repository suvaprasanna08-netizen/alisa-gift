import { UniverseState } from '../types/universe';

const STORAGE_KEY = 'alisa_little_universe_v1';

export const DEFAULT_STATE: UniverseState = {
  hasOpenedIntro: false,
  language: 'ru',
  atmosphere: 'night',
  snowIntensity: 55,
  soundEnabled: true,
  visitedLocations: [],
  openedOrnaments: [],
  castleLetterOpened: false,
  openedGifts: [],
  readBooks: [],
  watchedStories: [],
  openedDoors2027: [],
  collectedSouvenirs2027: [],
  openedAdventDays: [],
  discoveries: [],
  secretKeyFound: false,
  secretLetterOpened: false,
  finaleVisited: false,
  wishes: [],
  lanterns: [
    {
      id: 'seed-1',
      kind: 'hope2027',
      text: 'Пусть 2027 год принесёт лёгкость, тепло и много красивых открытий.',
      createdAt: Date.now() - 86400000,
      x: 24,
      y: 34,
      color: '#e2c27d',
    },
    {
      id: 'seed-2',
      kind: 'enjoyed',
      text: 'Запах свежего мандарина и огни вечерних фонарей на чистом снегу.',
      createdAt: Date.now() - 43200000,
      x: 68,
      y: 28,
      color: '#d5ccf0',
    },
    {
      id: 'seed-3',
      kind: 'remember',
      text: 'Даже маленький лучик света делает вечер по-настоящему особенным.',
      createdAt: Date.now() - 21600000,
      x: 48,
      y: 52,
      color: '#ecc7d2',
    },
  ],
  snowflakes: [],
  bouquets: [],
  postcards: [],
  gameScores: {
    stars: 0,
    memory: 0,
    hidden: 0,
    jigsaw: 0,
    constellation: 0,
  },
  snowmanSaved: null,
};

export function loadUniverseState(): UniverseState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<UniverseState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      gameScores: {
        ...DEFAULT_STATE.gameScores,
        ...(parsed.gameScores ?? {}),
      },
      lanterns: Array.isArray(parsed.lanterns) && parsed.lanterns.length > 0
        ? parsed.lanterns
        : DEFAULT_STATE.lanterns,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function saveUniverseState(state: UniverseState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function resetUniverseProgress(): UniverseState {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
  return DEFAULT_STATE;
}
