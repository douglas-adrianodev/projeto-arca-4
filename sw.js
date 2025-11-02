const CACHE_NAME = 'arca-portal-v1';
// Lista de arquivos que seu app precisa para funcionar
const FILES_TO_CACHE = [
    'index.html',
    'style.css',
    'script.js',
    'logo-arca.png',
    'icon-192x192.png',
    'icon-512x512.png'
];

// Evento de "Instalação" - Salva os arquivos no cache
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => {
                return cache.addAll(FILES_TO_CACHE);
            })
    );
});

// Evento de "Fetch" - Tenta pegar da rede, se falhar, usa o cache
self.addEventListener('fetch', (event) => {
    event.respondWith(
        fetch(event.request)
            .catch(() => {
                return caches.match(event.request);
            })
    );
});