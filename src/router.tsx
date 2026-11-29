import type { AnchorHTMLAttributes, MouseEvent } from 'react'

export type Route =
  | { name: 'home' }
  | { name: 'projects' }
  | { name: 'profile' }
  | { name: 'project'; slug: string }
  | { name: 'notFound' }

function routeFromPath(path: string): Route {
  const cleaned = path.replace(/\/+$/, '') || '/'
  if (cleaned === '/projects') return { name: 'projects' }
  if (cleaned === '/profile') return { name: 'profile' }
  const project = cleaned.match(/^\/work\/([^/]+)$/)
  if (project) return { name: 'project', slug: decodeURIComponent(project[1]) }
  if (cleaned === '/') return { name: 'home' }
  return { name: 'notFound' }
}

export function parseRoute(): Route {
  const fromPath = routeFromPath(window.location.pathname)
  if (fromPath.name !== 'notFound') return fromPath

  const hash = window.location.hash
  if (hash.startsWith('#/')) {
    const fromHash = routeFromPath(hash.slice(1).split('?')[0])
    if (fromHash.name !== 'notFound') return fromHash
  }

  const state = window.history.state as { route?: string } | null
  if (typeof state?.route === 'string') {
    const fromState = routeFromPath(state.route)
    if (fromState.name !== 'notFound') return fromState
  }

  return { name: 'notFound' }
}

export function navigate(href: string) {
  const url = new URL(href, window.location.origin)
  history.pushState({ route: url.pathname }, '', url)
  window.dispatchEvent(new PopStateEvent('popstate'))

  if (url.hash) {
    requestAnimationFrame(() => {
      document.querySelector(url.hash)?.scrollIntoView({ behavior: 'smooth' })
    })
  } else {
    window.scrollTo({ top: 0 })
  }
}

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }

export function Link({ href, onClick, children, ...rest }: LinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event)
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return
    }
    const url = new URL(href, window.location.origin)
    if (url.origin !== window.location.origin) return
    event.preventDefault()
    navigate(href)
  }

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  )
}
