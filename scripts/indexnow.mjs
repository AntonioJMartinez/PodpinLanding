// Pings IndexNow (Bing, Yandex, Seznam…) with every URL in the live sitemap. Run after a deploy.
const key = '3e122ef193bfdaa88fabd884c6a85c25';
const host = 'getpodpin.com';
const sitemap = await (await fetch('https://' + host + '/sitemap.xml')).text();
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host, key, keyLocation: 'https://' + host + '/' + key + '.txt', urlList }),
});
console.log('IndexNow', res.status, urlList.length + ' URLs');
if (res.status >= 300) process.exit(1);
