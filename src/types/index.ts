export interface Card {
  id: string
  name: string
  elixir: number
  type: 'troop' | 'spell' | 'building'
  rarity: 'common' | 'rare' | 'epic' | 'legendary'
}

export interface Deck {
  id: string
  user_id: string
  name: string
  cards: string[]
  note?: string
  created_at: string
}

export interface Battle {
  id: string
  user_id: string
  deck_id: string
  result: 'win' | 'loss'
  opponent_deck?: string[]
  mode: string
  created_at: string
}

export interface ShieldTimer {
  id: string
  user_id: string
  end_time: string
  label?: string
}