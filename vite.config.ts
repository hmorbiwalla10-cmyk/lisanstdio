import { Script } from 'node:vm'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

// Surfaces of the 3D scenes: like the scenes, kept once they have been used.
const TEXTURES = /(ashlar|asphalt|bandgold|bandstone|bluetile|carved|cloth|cobble|floor|gilded|grass|marble|plaster|rooftile|sand|sky|water|wood|pic_\w+?)(_n)?-[\w-]{8}\.webp$/

// Stops the build when the service worker would not run (a lost backslash once did that).
function checked(code: string) {
  new Script(code)
  return code
}

// Writes sw.js with the list of built files, so the app can be installed on a
// phone and opened offline. A new build gets a new cache name, which replaces
// the old copy the next time the learner is online.
function serviceWorker(): Plugin {
  return {
    name: 'lisan-service-worker',
    apply: 'build',
    generateBundle(_, bundle) {
      // The big 3D scenes are kept once the learner has opened them, not up front.
      const files = ['./', ...Object.keys(bundle).filter((f) => !/\.(glb|mp4)$/.test(f) && !TEXTURES.test(f)).map((f) => `./${f}`), './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png', './icons/apple-touch-icon.png']
      const version = Date.now().toString(36)
      this.emitFile({
        type: 'asset',
        fileName: 'sw.js',
        source: checked(`// Generated at build time by vite.config.ts.
const CACHE = 'lisan-${version}'
// Pictures of the walks: kept after the first visit, and through app updates.
const WALKS = 'lisan-walks-5'
const FILES = ${JSON.stringify(files)}
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()))
})
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k !== WALKS).map((k) => caches.delete(k)))).then(() => self.clients.claim()))
})
// Daily reminders (Web Push).
self.addEventListener('push', (e) => {
  let d = {}
  try { d = e.data ? e.data.json() : {} } catch { d = { body: e.data && e.data.text() } }
  e.waitUntil(self.registration.showNotification(d.title || 'Lisan ud Dawat', { body: d.body || '', icon: './icons/icon-192.png', badge: './icons/icon-192.png', tag: 'lisan-reminder', renotify: true, data: { url: d.url || './' } }))
})
self.addEventListener('notificationclick', (e) => {
  e.notification.close()
  const target = new URL((e.notification.data && e.notification.data.url) || './', self.registration.scope).href
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
    for (const c of list) if ('focus' in c) return c.focus()
    return self.clients.openWindow(target)
  }))
})
self.addEventListener('fetch', (e) => {
  const req = e.request
  if (req.method !== 'GET') return
  const url = new URL(req.url)
  // Sign-in and other server routes always go to the network, never the cache.
  if (url.pathname.startsWith('/api/')) return
  // Pages: network first so updates arrive, cached copy when offline.
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then((res) => { const copy = res.clone(); caches.open(CACHE).then((c) => c.put('./', copy)); return res }).catch(() => caches.match('./')))
    return
  }
  // Films are asked for in pieces, which a cache cannot answer. Offline, the still picture shows.
  if (url.pathname.endsWith('.mp4')) return
  if (url.pathname.includes('/walks/') || url.pathname.includes('/walks-lite/')) {
    e.respondWith(caches.open(WALKS).then((c) => c.match(req).then((hit) => hit || fetch(req).then((res) => { if (res.status === 200) c.put(req, res.clone()); return res }))))
    return
  }
  // Built files and Google Fonts: cache first, then remember anything new.
  if (url.origin === location.origin || url.host.endsWith('fonts.googleapis.com') || url.host.endsWith('fonts.gstatic.com')) {
    e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((res) => { if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)) } return res })))
  }
})
`),
      })
    },
  }
}

// The single page holds everything in memory at once, so it carries only the light films and scenes.
function onlyLight(): Plugin {
  return {
    name: 'only-light-files',
    enforce: 'pre',
    resolveId(source, importer) {
      const to = source.replace(/film\/gate-([lp])\.(mp4|webp)/, 'film/gate-$1-lite.$2').replace(/assets\/live\/(masjid|manzil|mujtama)\.glb/, 'assets/live/lite/$1.glb')
      return to === source ? null : this.resolve(to, importer, { skipSelf: true })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  assetsInclude: ['**/*.glb'],
  plugins: [react(), serviceWorker(), ...(process.env.SINGLE && !process.env.VITE_APK ? [onlyLight()] : [])],
  base: './',
  // Inline the Lisan ud Dawat fonts so the app works as a single file.
  // SINGLE=1 (npm run single-file): one bundle, every asset inlined, so the
  // whole app fits in one HTML file (three.js included).
  // VITE_APK=1 as well (the Android app): only the fonts go into the page, and
  // everything else lies next to it, so an old phone does not read it all at once.
  build: process.env.VITE_APK
    ? { assetsInlineLimit: (f) => /\.woff2?$/.test(f), assetsDir: '', outDir: 'dist-single', target: ['es2019', 'chrome67'], cssTarget: ['chrome67'], rollupOptions: { output: { inlineDynamicImports: true } } }
    : process.env.SINGLE
    ? { assetsInlineLimit: 100 * 1024 * 1024, outDir: 'dist-single', rollupOptions: { output: { inlineDynamicImports: true } } }
    : { assetsInlineLimit: 1024, target: ['es2019', 'chrome67', 'safari13'], cssTarget: ['chrome67', 'safari13'] }, // pictures stay separate files, so the first page opens fast; older browsers can read the code
})
