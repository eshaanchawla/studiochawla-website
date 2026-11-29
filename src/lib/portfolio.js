import { useEffect, useState } from 'react'
import projects from '../data/projects.json'

export const DISCIPLINES = [
  { key: 'architecture', label: 'Architecture', divisions: ['residential', 'commercial', 'educational', 'hospitality'] },
  { key: 'interiors', label: 'Interiors', divisions: ['residential', 'commercial', 'workspaces', 'hospitality'] },
]

export const PROJECTS = projects
export const FEATURED = projects.filter(p => p.featured)

export const title = s => s[0].toUpperCase() + s.slice(1)
export const discOf = key => DISCIPLINES.find(d => d.key === key)

export const projectsIn = (disc, div) =>
  projects.filter(p => p.discipline === disc && (!div || p.division === div))

// The image that stands for a group: its first featured project's cover, else the first project's.
export const coverOf = list => (list.find(p => p.featured) ?? list[0])?.cover

// The browser picks the same file for the loader and for the cards, so the loader's work is reused.
export const CARD_SIZES = '(max-width: 767px) 100vw, 50vw'

// URL hash is the source of truth, so Back/Forward and shared links work:
// #work/  ·  #work/architecture  ·  #work/architecture/residential  ·  #work/architecture/residential/<slug>
export const hrefFor = (...parts) => `#work/${parts.filter(Boolean).join('/')}`
export const projectHref = p => hrefFor(p.discipline, p.division, p.slug)

function parse(hash) {
  const [root, d, v, s] = hash.replace(/^#/, '').split('/')
  const disc = root === 'work' ? discOf(d) : undefined
  const div = disc?.divisions.includes(v) ? v : undefined
  const project = div ? projects.find(p => p.discipline === disc.key && p.division === div && p.slug === s) : undefined
  return { disc, div, project, key: [disc?.key, div, project?.slug].filter(Boolean).join('/') }
}

export function useRoute() {
  const [hash, setHash] = useState(() => window.location.hash)
  useEffect(() => {
    const on = () => setHash(window.location.hash)
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return parse(hash)
}
