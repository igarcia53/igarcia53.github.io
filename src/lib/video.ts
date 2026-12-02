export type VideoPlatform = 'tiktok' | 'youtube';

export interface ParsedVideo {
  platform: VideoPlatform;
  id: string;
  url: string;
  embedUrl: string;
  label: string;
}

const YOUTUBE_HOSTS = new Set([
  'youtube.com',
  'www.youtube.com',
  'm.youtube.com',
  'youtu.be',
  'www.youtu.be',
]);

const TIKTOK_HOSTS = new Set(['tiktok.com', 'www.tiktok.com', 'vm.tiktok.com', 'm.tiktok.com']);

function hostOf(url: URL): string {
  return url.hostname.toLowerCase();
}

function youtubeId(url: URL): string | undefined {
  const host = hostOf(url);
  if (host === 'youtu.be' || host === 'www.youtu.be') {
    const id = url.pathname.split('/').filter(Boolean)[0];
    return id || undefined;
  }
  if (url.pathname.startsWith('/embed/')) {
    const id = url.pathname.split('/')[2];
    return id || undefined;
  }
  if (url.pathname.startsWith('/shorts/')) {
    const id = url.pathname.split('/')[2];
    return id || undefined;
  }
  const fromQuery = url.searchParams.get('v');
  return fromQuery || undefined;
}

function tiktokId(url: URL): string | undefined {
  const match = url.pathname.match(/\/video\/(\d+)/);
  return match?.[1];
}

export function detectPlatform(urlString: string): VideoPlatform | undefined {
  let url: URL;
  try {
    url = new URL(urlString);
  } catch {
    return undefined;
  }
  const host = hostOf(url);
  if (YOUTUBE_HOSTS.has(host)) return 'youtube';
  if (TIKTOK_HOSTS.has(host) || host.endsWith('.tiktok.com')) return 'tiktok';
  return undefined;
}

export function parseVideoUrl(
  urlString: string,
  platformHint?: VideoPlatform,
): ParsedVideo | undefined {
  let url: URL;
  try {
    url = new URL(urlString);
  } catch {
    return undefined;
  }

  const platform = platformHint ?? detectPlatform(urlString);
  if (!platform) return undefined;

  if (platform === 'youtube') {
    const id = youtubeId(url);
    if (!id) return undefined;
    return {
      platform,
      id,
      url: `https://www.youtube.com/watch?v=${id}`,
      embedUrl: `https://www.youtube-nocookie.com/embed/${id}`,
      label: 'YouTube',
    };
  }

  const id = tiktokId(url);
  if (!id) return undefined;
  return {
    platform,
    id,
    url: urlString.split('?')[0] ?? urlString,
    embedUrl: `https://www.tiktok.com/embed/v2/${id}`,
    label: 'TikTok',
  };
}
