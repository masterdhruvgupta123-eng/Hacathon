const CACHE_NAME = 'fitforge-v1'
const STATIC_ASSETS = [
  '/',
  '/index.html',
]

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS)
    })
  )
  self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      )
    })
  )
  self.clients.claim()
})

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse
      }

      return fetch(event.request).then((response) => {
        if (!response || response.status !== 200 || response.type !== 'basic') {
          return response
        }

        const responseToCache = response.clone()
        caches.open(CACHE_NAME).then((cache) => {
          cache.put(event.request, responseToCache)
        })

        return response
      }).catch(() => {
        if (event.request.destination === 'document') {
          return caches.match('/index.html')
        }
      })
    })
  )
})

self.addEventListener('sync', (event) => {
  if (event.tag === 'sync-data') {
    event.waitUntil(syncPendingData())
  }
})

async function syncPendingData() {
  const pending = JSON.parse(localStorage.getItem('fitforge_pending_sync') || '[]')
  for (const item of pending) {
    try {
      const token = localStorage.getItem('fitforge_token')
      await fetch('/api/sync', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(item)
      })
    } catch (e) {
      console.log('Sync failed for item:', item)
    }
  }
  localStorage.setItem('fitforge_pending_sync', JSON.stringify([]))
}

self.addEventListener('push', (event) => {
  const options = {
    body: event.data?.text() || 'Time to workout!',
    icon: '/icon-192.png',
    badge: '/badge-72.png',
    vibrate: [100, 50, 100],
    data: {
      dateOfArrival: Date.now(),
      primaryKey: 1,
    },
    actions: [
      { action: 'workout', title: '💪 Start Workout' },
      { action: 'dismiss', title: 'Dismiss' },
    ]
  }

  event.waitUntil(
    self.registration.showNotification('FitForge AI', options)
  )
})

self.addEventListener('notificationclick', (event) => {
  event.notification.close()

  if (event.action === 'workout') {
    event.waitUntil(
      clients.openWindow('/workout')
    )
  }
})