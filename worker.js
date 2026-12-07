/* دالة Cloudflare Worker: تجلب صورة المنتج وسعره من أمازون عبر Creators API الرسمية.
   لا تضع المفاتيح في هذا الملف أبدًا: ضعها في Settings > Variables and Secrets (اقرأ README-worker.txt). */
const TOKEN_URL = {
  '3.1': 'https://api.amazon.com/auth/o2/token',      // أمريكا الشمالية
  '3.2': 'https://api.amazon.co.uk/auth/o2/token',    // أوروبا والشرق الأوسط (مصر أمازون)
  '3.3': 'https://api.amazon.co.jp/auth/o2/token'     // الشرق الأقصى
};
const TTL = 6 * 3600; // نخزّن النتيجة 6 ساعات فقط (أمازون تمنع الاحتفاظ ببيانات الأسعار طويلًا)
let tok = { v: null, exp: 0 };

async function getToken(env) {
  if (tok.v && Date.now() < tok.exp - 60000) return tok.v;
  const url = TOKEN_URL[env.CREDENTIAL_VERSION || '3.2'];
  if (!url) throw new Error('unsupported credential version');
  const r = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      grant_type: 'client_credentials',
      client_id: env.CREDENTIAL_ID,
      client_secret: env.CREDENTIAL_SECRET,
      scope: 'creatorsapi::default'
    })
  });
  if (!r.ok) throw new Error('token ' + r.status);
  const j = await r.json();
  tok = { v: j.access_token, exp: Date.now() + (j.expires_in || 3600) * 1000 };
  return tok.v;
}

async function search(env, q) {
  const marketplace = env.MARKETPLACE || 'www.amazon.eg';
  const r = await fetch('https://creatorsapi.amazon/catalog/v1/searchItems', {
    method: 'POST',
    headers: {
      'Authorization': 'Bearer ' + (await getToken(env)),
      'Content-Type': 'application/json',
      'x-marketplace': marketplace
    },
    body: JSON.stringify({
      partnerTag: env.PARTNER_TAG,
      keywords: q,
      itemCount: 1,
      marketplace: marketplace,
      resources: ['images.primary.medium', 'itemInfo.title', 'offersV2.listings.price']
    })
  });
  if (!r.ok) throw new Error('search ' + r.status);
  const j = await r.json();
  const it = j && j.searchResult && j.searchResult.items && j.searchResult.items[0];
  if (!it) return { found: false };
  const price = it.offersV2 && it.offersV2.listings && it.offersV2.listings[0] && it.offersV2.listings[0].price;
  return {
    found: true,
    title: it.itemInfo && it.itemInfo.title && it.itemInfo.title.displayValue || '',
    image: it.images && it.images.primary && it.images.primary.medium && it.images.primary.medium.url || '',
    url: it.detailPageURL || '',
    price: price && price.money && price.money.displayAmount || ''
  };
}

export default {
  async fetch(req, env, ctx) {
    const origin = req.headers.get('Origin') || '';
    const allowed = env.ALLOWED_ORIGIN || '';
    const cors = {
      'Access-Control-Allow-Origin': allowed || '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Vary': 'Origin'
    };
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    const u = new URL(req.url);
    if (u.pathname !== '/product') return new Response('Not found', { status: 404, headers: cors });
    if (allowed && origin && origin !== allowed) return new Response('Forbidden', { status: 403, headers: cors });
    const q = (u.searchParams.get('q') || '').trim().slice(0, 100);
    if (!q) return new Response(JSON.stringify({ found: false }), { status: 400, headers: { ...cors, 'Content-Type': 'application/json' } });

    const key = new Request('https://cache.local/product?q=' + encodeURIComponent(q.toLowerCase()));
    const cache = caches.default;
    const hit = await cache.match(key);
    if (hit) { const h = new Response(hit.body, hit); Object.entries(cors).forEach(([k, v]) => h.headers.set(k, v)); h.headers.set('X-Cache', 'HIT'); return h; }

    let data;
    try { data = await search(env, q); }
    catch (e) { return new Response(JSON.stringify({ found: false, error: String(e.message || e) }), { status: 502, headers: { ...cors, 'Content-Type': 'application/json' } }); }
    const res = new Response(JSON.stringify(data), { headers: { ...cors, 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=' + (data.found ? TTL : 3600), 'X-Cache': 'MISS' } });
    ctx.waitUntil(cache.put(key, res.clone()));
    return res;
  }
};
