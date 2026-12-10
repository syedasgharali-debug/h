import { COLLECTION_META_MAP, CollectionSlug, ManagedCandle } from '../data/storeState';

export type PolicySlug = 'privacy' | 'terms' | 'shipping' | 'returns';

export type AppRoute =
  | { view: 'home' }
  | { view: 'shop'; initialQuery?: string }
  | { view: 'collection'; slug: CollectionSlug }
  | { view: 'product'; slug: string }
  | { view: 'our-story' }
  | { view: 'about-us' }
  | { view: 'craftsmanship' }
  | { view: 'candle-care' }
  | { view: 'contact' }
  | { view: 'track-order' }
  | { view: 'account' }
  | { view: 'policy'; slug: PolicySlug }
  | { view: 'admin' }
  | { view: 'not-found'; attemptedPath: string };

function normalizePath(rawPath: string): string {
  const cleaned = rawPath.split('?')[0].trim();
  if (!cleaned || cleaned === '/') return '/';
  return cleaned.endsWith('/') ? cleaned.slice(0, -1) : cleaned;
}

export function parseAppRoute(
  pathname: string = window.location.pathname,
  hash: string = window.location.hash,
  search: string = window.location.search
): AppRoute {
  const cleanHash = hash.trim();

  // 1. Preserve legacy hash routes (#admin, #/candle/<slug>, #gift-sets, etc.)
  if (cleanHash === '#admin' || cleanHash === '#/admin') {
    return { view: 'admin' };
  }
  if (cleanHash === '#account' || cleanHash === '#/account') {
    return { view: 'account' };
  }
  if (cleanHash === '#craft' || cleanHash === '#/craft') {
    return { view: 'craftsmanship' };
  }
  if (cleanHash === '#care-guide' || cleanHash === '#/care-guide') {
    return { view: 'candle-care' };
  }
  if (cleanHash === '#gift-sets' || cleanHash === '#/gift-sets') {
    return { view: 'collection', slug: 'gift-sets' };
  }
  if (cleanHash === '#bath-body' || cleanHash === '#/bath-body') {
    return { view: 'collection', slug: 'bath-body' };
  }
  if (cleanHash === '#track-order' || cleanHash === '#/track-order') {
    return { view: 'track-order' };
  }
  if (cleanHash === '#contact' || cleanHash === '#/contact') {
    return { view: 'contact' };
  }
  if (cleanHash === '#about' || cleanHash === '#about-glorya') {
    return { view: 'about-us' };
  }
  if (cleanHash.startsWith('#/candle/')) {
    const slug = cleanHash.replace('#/candle/', '').trim();
    if (slug) return { view: 'product', slug };
  }
  if (cleanHash.startsWith('#/')) {
    // Support hash-fallback paths such as #/shop, #/collections/festive, etc.
    const hashPath = cleanHash.slice(1);
    return matchNormalizedPath(normalizePath(hashPath), search);
  }

  // 2. Match clean browser pathname routes (/shop, /collections/*, /our-story, etc.)
  return matchNormalizedPath(normalizePath(pathname), search);
}

function matchNormalizedPath(path: string, search: string): AppRoute {
  if (path === '/' || path === '/index.html') {
    return { view: 'home' };
  }
  if (path === '/admin') {
    return { view: 'admin' };
  }
  if (path === '/shop') {
    const params = new URLSearchParams(search);
    const q = params.get('q') ?? undefined;
    return { view: 'shop', initialQuery: q };
  }
  if (path === '/our-story') {
    return { view: 'our-story' };
  }
  if (path === '/about-us') {
    return { view: 'about-us' };
  }
  if (path === '/craftsmanship') {
    return { view: 'craftsmanship' };
  }
  if (path === '/candle-care') {
    return { view: 'candle-care' };
  }
  if (path === '/contact') {
    return { view: 'contact' };
  }
  if (path === '/track-order') {
    return { view: 'track-order' };
  }
  if (path === '/account') {
    return { view: 'account' };
  }
  if (path.startsWith('/collections/')) {
    const slug = path.replace('/collections/', '') as CollectionSlug;
    if (slug in COLLECTION_META_MAP) {
      return { view: 'collection', slug };
    }
    return { view: 'not-found', attemptedPath: path };
  }
  if (path.startsWith('/candle/') || path.startsWith('/product/')) {
    const slug = path.replace(/^\/(candle|product)\//, '').trim();
    if (slug) return { view: 'product', slug };
  }
  if (path.startsWith('/policies/')) {
    const slug = path.replace('/policies/', '') as PolicySlug;
    if (slug === 'privacy' || slug === 'terms' || slug === 'shipping' || slug === 'returns') {
      return { view: 'policy', slug };
    }
  }
  return { view: 'not-found', attemptedPath: path };
}

export function routeToUrl(route: AppRoute): string {
  switch (route.view) {
    case 'home':
      return '/';
    case 'shop':
      return route.initialQuery
        ? `/shop?q=${encodeURIComponent(route.initialQuery)}`
        : '/shop';
    case 'collection':
      return `/collections/${route.slug}`;
    case 'product':
      return `/candle/${route.slug}`;
    case 'our-story':
      return '/our-story';
    case 'about-us':
      return '/about-us';
    case 'craftsmanship':
      return '/craftsmanship';
    case 'candle-care':
      return '/candle-care';
    case 'contact':
      return '/contact';
    case 'track-order':
      return '/track-order';
    case 'account':
      return '/account';
    case 'policy':
      return `/policies/${route.slug}`;
    case 'admin':
      return '/#admin';
    case 'not-found':
      return route.attemptedPath || '/404';
  }
}

export function navigateToRoute(route: AppRoute): void {
  const targetUrl = routeToUrl(route);
  try {
    if (route.view === 'admin') {
      window.history.pushState({}, '', '/');
      window.location.hash = '#admin';
    } else {
      window.history.pushState({}, '', targetUrl);
    }
  } catch {
    // Graceful hash fallback for restricted sandbox environments
    window.location.hash = route.view === 'admin' ? '#admin' : `#${targetUrl}`;
  }
  window.dispatchEvent(new PopStateEvent('popstate'));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

export function getRouteSeoMeta(
  route: AppRoute,
  candles: ManagedCandle[]
): { title: string; description: string; canonicalPath: string } {
  switch (route.view) {
    case 'home':
      return {
        title: 'GLORYA — Handcrafted Luxury Candles & Home Fragrance',
        description:
          'Discover GLORYA handcrafted Indian soy wax candles, sculptural fluted pillars, and ribboned gift sets poured in small batches in Raipur.',
        canonicalPath: '/',
      };
    case 'shop':
      return {
        title: 'Shop All Candles — GLORYA Luxury Home Fragrance',
        description:
          'Browse the complete collection of 20 handcrafted GLORYA scented candles, sculptural pillars, ceramic vessels, and curated gift sets.',
        canonicalPath: '/shop',
      };
    case 'collection': {
      const meta = COLLECTION_META_MAP[route.slug];
      return {
        title: `${meta.title} — GLORYA Handcrafted Candles`,
        description: meta.description,
        canonicalPath: `/collections/${route.slug}`,
      };
    }
    case 'product': {
      const candle = candles.find((c) => c.slug === route.slug);
      if (candle) {
        return {
          title: `${candle.name} — GLORYA Handcrafted Candles`,
          description:
            candle.shortSummary ??
            `${candle.name} (${candle.collection}) — ${candle.scentSummary}. Hand-poured in India by GLORYA.`,
          canonicalPath: `/candle/${candle.slug}`,
        };
      }
      return {
        title: 'Product Not Found — GLORYA',
        description: 'Explore handcrafted GLORYA candles and home fragrance collections.',
        canonicalPath: `/candle/${route.slug}`,
      };
    }
    case 'our-story':
      return {
        title: 'Our Story — The Journey of GLORYA Candles',
        description:
          'Read the story behind GLORYA: our devotion to slow light, sculptural wax artistry, and botanical home fragrance crafted in India.',
        canonicalPath: '/our-story',
      };
    case 'about-us':
      return {
        title: 'About Us — GLORYA Handcrafted Candle Atelier',
        description:
          'Learn who GLORYA is, our product focus, small-batch quality standards, and how we craft clean-burning scented candles for Indian homes.',
        canonicalPath: '/about-us',
      };
    case 'craftsmanship':
      return {
        title: 'Craftsmanship — Small-Batch Candle Making | GLORYA',
        description:
          'Explore GLORYA candle craftsmanship: clean-burning soy wax blends, cotton and wooden wicks, and artisan hand-pouring in Raipur.',
        canonicalPath: '/craftsmanship',
      };
    case 'candle-care':
      return {
        title: 'Candle Care Guide — Burn Ritual & Safety | GLORYA',
        description:
          'Follow the GLORYA Candle Care Guide for an even first burn memory ring, 5mm wick trimming, and safe ceramic vessel care.',
        canonicalPath: '/candle-care',
      };
    case 'contact':
      return {
        title: 'Contact Us — GLORYA Raipur Candle Atelier',
        description:
          'Reach the GLORYA studio for order assistance, wedding favours, Diwali corporate gifting, and fragrance enquiries.',
        canonicalPath: '/contact',
      };
    case 'track-order':
      return {
        title: 'Track My Order — GLORYA Atelier India',
        description:
          'Track your GLORYA candle order status across India and download your 18% GST tax invoice.',
        canonicalPath: '/track-order',
      };
    case 'account':
      return {
        title: 'My Account & Orders — GLORYA',
        description:
          'Sign in to your GLORYA account to view order history, track shipments, and access GST invoices.',
        canonicalPath: '/account',
      };
    case 'policy': {
      const titles: Record<PolicySlug, string> = {
        privacy: 'Privacy Policy — GLORYA',
        terms: 'Terms & Conditions — GLORYA',
        shipping: 'Shipping Policy — GLORYA',
        returns: 'Return & Refund Policy — GLORYA',
      };
      return {
        title: titles[route.slug],
        description: `Review GLORYA ${route.slug} guidelines for Pan-India candle orders and atelier client care.`,
        canonicalPath: `/policies/${route.slug}`,
      };
    }
    case 'admin':
      return {
        title: 'Admin Operations — GLORYA',
        description: 'GLORYA internal administration console.',
        canonicalPath: '/#admin',
      };
    case 'not-found':
      return {
        title: 'Page Not Found (404) — GLORYA',
        description: 'The requested GLORYA page could not be found. Return to the storefront or browse our collections.',
        canonicalPath: route.attemptedPath || '/404',
      };
  }
}
