export type Language = 'ru' | 'en';

export type AtmosphereMode = 'night' | 'day';

export type ViewId =
  | 'opening'
  | 'village'
  | 'castle'
  | 'garden'
  | 'library'
  | 'observatory'
  | 'cafe'
  | 'cinema'
  | 'gifts'
  | 'memories'
  | 'music'
  | 'rooftop'
  | 'doors2027'
  | 'games'
  | 'secretLetter'
  | 'finale';

export type MusicCategoryId =
  | 'calm_evening'
  | 'winter_tale'
  | 'christmas_mood'
  | 'starry_night'
  | 'magic_forest';

export interface BilingualText {
  ru: string;
  en: string;
}

export interface WishItem {
  id: string;
  text: string;
  createdAt: number;
  x: number;
  y: number;
  color: string;
}

export type LanternKind = 'enjoyed' | 'experience' | 'remember' | 'hope2027';

export interface LanternItem {
  id: string;
  kind: LanternKind;
  text: string;
  createdAt: number;
  x: number;
  y: number;
  color: string;
}

export interface SavedSnowflake {
  id: string;
  name: string;
  branches: number;
  shape: 'crystal' | 'fern' | 'star' | 'floral';
  innerRadius: number;
  outerStyle: 'diamond' | 'arrow' | 'pearl' | 'crown';
  color: string;
  glow: boolean;
  message: string;
  createdAt: number;
}

export interface BouquetItem {
  id: string;
  flowers: string[];
  wrap: string;
  ribbon: string;
  note: string;
  createdAt: number;
}

export interface PostcardItem {
  id: string;
  template: 'village' | 'castle' | 'aurora' | 'island';
  title: string;
  message: string;
  sender: string;
  createdAt: number;
}

export interface UniverseState {
  hasOpenedIntro: boolean;
  language: Language;
  atmosphere: AtmosphereMode;
  snowIntensity: number; // 0 to 100
  soundEnabled: boolean;
  visitedLocations: ViewId[];
  openedOrnaments: number[];
  castleLetterOpened: boolean;
  openedGifts: number[];
  readBooks: string[];
  watchedStories: string[];
  openedDoors2027: number[];
  collectedSouvenirs2027: number[];
  openedAdventDays: number[];
  discoveries: string[];
  secretKeyFound: boolean;
  secretLetterOpened: boolean;
  finaleVisited: boolean;
  wishes: WishItem[];
  lanterns: LanternItem[];
  snowflakes: SavedSnowflake[];
  bouquets: BouquetItem[];
  postcards: PostcardItem[];
  gameScores: {
    stars: number;
    memory: number;
    hidden: number;
    jigsaw: number;
    constellation: number;
  };
  snowmanSaved: {
    hat: string;
    scarf: string;
    nose: string;
    eyes: string;
    buttons: string;
    arms: string;
  } | null;
}
