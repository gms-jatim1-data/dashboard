// Push reminders (owner, 2026-11-13): the background script the phone keeps for this address. Tapping a reminder opens
// its link (the quick-input form with city and date filled in).
// 2026-12-09: this script shows every reminder itself. Firebase's own background script showed nothing while a page of
// this address was open on screen (it handed the message to that page, which ignored it), and an iPhone cancels the
// sign-up of a Home Screen app that receives pushes without showing them. Firebase is still used on notify.html to get
// the phone's address (token); nothing here needs it.

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

// A message sent by Notif.js notifSendAll_ arrives as { notification: { title, body, icon, badge, tag }, data: { url, tag },
// fcmOptions: { link } }.
self.addEventListener('push', e => {
  let p = {};
  try { p = e.data ? e.data.json() : {}; } catch (err) { p = { notification: { body: e.data ? e.data.text() : '' } }; }
  const n = p.notification || {}, d = p.data || {};
  const url = (p.fcmOptions && p.fcmOptions.link) || n.click_action || d.url || './';
  const opts = { body: n.body || '', icon: n.icon || 'icon-192.png', badge: n.badge || 'icon-192.png', data: { url } };
  if (n.tag || d.tag) opts.tag = n.tag || d.tag;
  e.waitUntil(self.registration.showNotification(n.title || 'GMS Jatim 1 Dashboard', opts));
});

// Tapping a reminder: the app, if open, goes to its link; otherwise the link opens.
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || './', self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    const open = list.find(c => c.url.indexOf(self.registration.scope) === 0 && 'navigate' in c);
    if (!open) return self.clients.openWindow(url);
    return open.navigate(url).then(c => (c || open).focus()).catch(() => self.clients.openWindow(url));
  }));
});
