import { useEffect, useState } from 'react'

const SRC = '/assets/branding/logo/studio-chawla-logo-horizontal.svg'
let cached = null

// Inlines the brand's horizontal logo so the wordmark can follow `color`
// (ink on linen, linen over photos). The mark keeps its stone/umber halves.
export default function Logo({ className = '' }) {
  const [svg, setSvg] = useState(cached)

  useEffect(() => {
    if (cached) return
    fetch(SRC)
      .then(r => r.text())
      .then(text => {
        cached = text
          .replace(/<title>[\s\S]*?<\/title>/, '')
          .replace(/role="img" aria-label="[^"]*"/, 'aria-hidden="true" focusable="false"')
          .replace(/(stroke|fill)="#(1E1914|3A2A1C)"/g, '$1="currentColor"')
        setSvg(cached)
      })
      .catch(() => {})
  }, [])

  return (
    <span
      className={`logo ${className}`}
      role="img"
      aria-label="Studio Chawla — Architecture | Interiors"
      dangerouslySetInnerHTML={svg ? { __html: svg } : undefined}
    />
  )
}
