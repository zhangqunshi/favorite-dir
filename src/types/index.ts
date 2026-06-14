export interface FavoriteItem {
  id: string;
  name: string;
  path: string;
  type: 'file' | 'dir';
  pinned: boolean;
  order: number;
  createdAt: number;
}

export type Animal = 'dog' | 'cat' | 'rabbit' | 'hedgehog' | 'sparrow' | 'hamster' | 'duck' | 'fox' | 'bear' | 'capybara' | 'gingerCat' | 'owl' | 'penguin' | 'panda';

export type Theme = 'light' | 'dark' | 'system';

export interface AppConfig {
  animal: Animal;
  theme?: Theme;
  floatWindowEnabled?: boolean;
  floatPos?: { x: number; y: number };
  mainWindowSize?: { width: number; height: number };
  locale?: string;
}
