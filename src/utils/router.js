// Hash-based router (no react-router dependency).
// Hash segment: #/path  or  #/path/:id  or  #/
// Link building uses React.createElement so this file stays pure JS (no JSX transform
// needed by @vitejs/plugin-react on .js files).

export function parseHash(hash = window.location.hash) {
  // Strip leading '#', trim.
  const clean = (hash || '').replace(/^#\/?/, '')
  if (!clean) return { path: 'home', params: {} }

  const [path, ...rest] = clean.split('/')
  const params = {}
  rest.forEach((segment, i) => {
    if (segment) params[`param${i}`] = segment
  })
  // Convention: first segment after path is the id for detail routes.
  if (rest[0]) params.id = rest[0]
  return { path, params }
}

export function buildHash(path, id) {
  return id ? `#/${path}/${id}` : `#/${path}`
}

// Route match: exact path match, supports optional trailing param segment.
export function matchRoute(routePath, currentPath) {
  return routePath === currentPath
}
