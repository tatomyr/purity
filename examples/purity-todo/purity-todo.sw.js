const cacheName = self.registration.scope

self.addEventListener("install", () => {
  self.skipWaiting()
})

// FIXME: remove this handler once most installed copies run 2.28 or later.
self.addEventListener("activate", e => {
  // Migrate 2.27 -> 2.28
  // A cache had the version in its name, and the new one does not, so the old ones are deleted.
  // Do not delete other caches since this app shares the same origin as others
  // (especially 'Lord of Passwords' which depends on the cached data).
  e.waitUntil(
    (async () => {
      const keys = await caches.keys()
      await Promise.all(
        keys
          .filter(key => key !== cacheName && key.startsWith(cacheName))
          .map(key => caches.delete(key))
      )
    })()
  )
})

const isOwnFile = request =>
  request.method === "GET" &&
  new URL(request.url).origin === self.location.origin

const respond = async request => {
  const cache = await caches.open(cacheName)
  try {
    const response = await fetch(request, {cache: "no-cache"})
    cache.put(request, response.clone())
    return response
  } catch {
    return cache.match(request)
  }
}

self.addEventListener("fetch", e => {
  if (isOwnFile(e.request)) {
    e.respondWith(respond(e.request))
  }
})
