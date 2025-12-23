
export enum Category {
  Icebreaker = 'Rompehielo',
  Spicy = 'Picantón',
  Physical = 'Físico',
  Crazy = 'Retos Locos',
  Shameless = 'Sinvergüenza',
  Christmas = 'Espíritu Navideño',
  Couples = 'Parejas',
  Drinking = 'Noche de Copas',
  Family = 'Rompehielo Familiar'
}

export enum GameMode {
  Navidad = 'Navideño',
  Copas = 'Noche de Copas',
  Familiar = 'Familiar',
  Picante = 'Picantón'
}

export interface GameConfig {
  categories: Category[];
  intensity: number; // 1-10
  participants: number;
  mode: GameMode;
}

export interface Challenge {
  id: string;
  text: string;
  category: Category;
  punishmentSuggestion: string;
}

export interface Feedback {
  challengeId: string;
  liked: boolean;
  category: Category;
  text: string;
}

export enum GamePhase {
  Setup = 'SETUP',
  Loading = 'LOADING',
  Playing = 'PLAYING',
  Summary = 'SUMMARY'
}
