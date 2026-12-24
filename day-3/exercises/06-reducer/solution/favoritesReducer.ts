export type FavoritesAction =
  { type: 'toggle'; id: string } | { type: 'clear' } | { type: 'favorite-all'; ids: string[] };

export function favoritesReducer(state: string[], action: FavoritesAction): string[] {
  switch (action.type) {
    case 'toggle':
      return state.includes(action.id) ? state.filter((id) => id !== action.id) : [...state, action.id];
    case 'clear':
      return [];
    case 'favorite-all':
      return [...state, ...action.ids.filter((id) => !state.includes(id))];
    default: {
      // Yeni bir eylem tipi eklenip burada unutulursa action artık never olmaz ve derleme hata verir.
      const unhandled: never = action;
      throw new Error(`Bilinmeyen eylem: ${JSON.stringify(unhandled)}`);
    }
  }
}
