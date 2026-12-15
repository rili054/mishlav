import { useState } from 'react'

export function useSearch(items, keys) {
  const [query, setQuery] = useState('')

  const filtered = query
    ? items.filter(item =>
        keys.some(key => String(item[key] ?? '').toLowerCase().includes(query.toLowerCase()))
      )
    : items

  return { query, setQuery, filtered }
}
