import { useEffect, useState } from 'react'
import { projects as defaults } from './data/projects.js'
export const imgSrc = (i) => (/^(https?:)?\/\//.test(i) || i.startsWith('/') ? i : '/projects/' + i)
// Bundled projects.js is the starting point; projects saved from /admin replace it.
export function useProjects() {
  const [list, setList] = useState(defaults)
  useEffect(() => {
    fetch('/api/projects').then((r) => (r.ok ? r.json() : null)).then((d) => { if (d && Array.isArray(d.projects)) setList(d.projects) }).catch(() => {})
  }, [])
  return list
}
