/* CORE Diagnostic web app. Only revalidate app launches and page reloads.
   Leave Supabase, uploaded documents and all other requests to the browser. */
'use strict';
const home = new URL(self.registration.scope);
const indexPath = new URL('index.html', home).pathname;
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || request.mode !== 'navigate') return;
  const url = new URL(request.url);
  if (url.origin !== home.origin || (url.pathname !== home.pathname && url.pathname !== indexPath)) return;
  event.respondWith(
    fetch(request, { cache: 'no-cache' }).catch(() => new Response(
      '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
      '<title>CORE Diagnostic</title><style>body{margin:12vh auto;padding:24px;max-width:30rem;font:17px/1.5 system-ui;color:#0f172a;background:#f1f5f9}h1{font-size:1.5rem}a{display:inline-block;background:#125bd6;color:white;padding:12px 20px;text-decoration:none;border-radius:10px}</style>' +
      '<h1>CORE Diagnostic</h1><p>We could not reach the clinic portal. Check your internet connection and try again.</p><a href="./">Try again</a></html>',
      { status: 503, headers: { 'Content-Type': 'text/html; charset=UTF-8', 'Cache-Control': 'no-store' } }
    ))
  );
});
