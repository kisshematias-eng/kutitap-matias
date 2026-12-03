import { useEffect } from 'react'
import { site } from '../data/site.js'

function setMeta(selector, attr, key, value) {
  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', value)
}

/** Sets the document title, description and Open Graph tags for a page. */
export function usePageMeta({ title, description = site.intro }) {
  useEffect(() => {
    const fullTitle = title ? `${title} – ${site.name}` : `${site.name} – ${site.tagline}`
    document.title = fullTitle
    setMeta('meta[name="description"]', 'name', 'description', description)
    setMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle)
    setMeta('meta[property="og:description"]', 'property', 'og:description', description)
    setMeta('meta[property="og:url"]', 'property', 'og:url', site.url + window.location.pathname)
  }, [title, description])
}
