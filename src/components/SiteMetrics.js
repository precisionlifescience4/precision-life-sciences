'use client';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';

function clean(event) {
  if (!event || typeof event.url !== 'string') return null;
  try {
    const parsed = new URL(event.url, window.location.origin);
    if (parsed.pathname.startsWith('/admin') || parsed.pathname.startsWith('/api')) return null;
    return { ...event, url: parsed.origin + parsed.pathname };
  } catch { return null; }
}

export default function SiteMetrics() {
  return <><Analytics beforeSend={clean} /><SpeedInsights beforeSend={clean} /></>;
}
