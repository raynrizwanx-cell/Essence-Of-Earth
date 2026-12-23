const photoModules = import.meta.glob('./assets/photos/**/*', {
  eager: true,
  query: '?url',
  import: 'default',
})

const normalizedModules = Object.entries(photoModules).map(([key, url]) => [
  key.replaceAll('\\', '/').replace('./assets/photos/', ''),
  url,
])

export function photoUrl(path) {
  const normalizedPath = path.replaceAll('\\', '/').replace(/^\/+/, '')
  const match = normalizedModules.find(([key]) =>
    key === normalizedPath || key.endsWith(`/${normalizedPath}`),
  )

  if (!match) {
    console.warn(`Photo asset not found: ${normalizedPath}`)
    return ''
  }

  return match[1]
}
