import type { Card } from '../types'

export const cards: Card[] = [
  { id: 'knight', name: '骑士', elixir: 3, type: 'troop', rarity: 'common' },
  { id: 'archers', name: '弓箭手', elixir: 3, type: 'troop', rarity: 'common' },
  { id: 'goblins', name: '哥布林', elixir: 2, type: 'troop', rarity: 'common' },
  { id: 'giant', name: '巨人', elixir: 5, type: 'troop', rarity: 'rare' },
  { id: 'skeleton', name: '骷髅', elixir: 1, type: 'troop', rarity: 'common' },
  { id: 'fireball', name: '火球', elixir: 4, type: 'spell', rarity: 'rare' },
  { id: 'tower', name: '公主塔', elixir: 4, type: 'building', rarity: 'common' },
  { id: 'dragon', name: '飞龙', elixir: 4, type: 'troop', rarity: 'epic' },
]

export function getCardById(id: string): Card | undefined {
  return cards.find(c => c.id === id)
}