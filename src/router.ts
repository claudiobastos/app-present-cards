export type Route =
  | { type: 'home' }
  | { type: 'category'; category: string }
  | { type: 'template'; id: string; theme?: string; density?: string };

export function parseRoute(): Route {
  const raw = window.location.hash.replace(/^#\/?/, '').trim() || '/';
  const [pathPart, queryPart = ''] = raw.split('?');
  const params = new URLSearchParams(queryPart);
  const segments = pathPart.split('/').filter(Boolean);

  if (segments.length === 0) {
    return { type: 'home' };
  }

  if (segments[0] === 'c' && segments[1]) {
    return { type: 'category', category: decodeURIComponent(segments[1]) };
  }

  if (segments[0] === 't' && segments[1]) {
    return {
      type: 'template',
      id: decodeURIComponent(segments[1]),
      theme: params.get('theme') ?? undefined,
      density: params.get('density') ?? undefined,
    };
  }

  return { type: 'home' };
}

export function navigateHash(path: string): void {
  const normalized = path.startsWith('#') ? path : `#/${path.replace(/^\//, '')}`;
  window.location.hash = normalized;
}

export function buildTemplateHash(
  id: string,
  opts?: { theme?: string; density?: string },
): string {
  const params = new URLSearchParams();
  if (opts?.theme) {
    params.set('theme', opts.theme);
  }
  if (opts?.density) {
    params.set('density', opts.density);
  }
  const q = params.toString();
  return `#/t/${encodeURIComponent(id)}${q ? `?${q}` : ''}`;
}
