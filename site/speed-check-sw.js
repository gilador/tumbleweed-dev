// The speed check's own service worker. The app's worker leaves everything in site/ alone, so without this one the
// page would not be isolated, and the model would run on one thread where the app has several (ADR 0054).
importScripts("../coi-sw.js");
addEventListener("fetch", (event) => {
  if (event.request.mode === "navigate") event.respondWith(fetch(event.request));
});
