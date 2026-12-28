import { useEffect, useState, useCallback } from 'react';

export type Route =
  | { page: 'home' }
  | { page: 'projects' }
  | { page: 'project'; slug: string }
  | { page: 'contact' };

export function parsePath(pathname: string): Route {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/' || clean === '/home') return { page: 'home' };
  if (clean === '/projects') return { page: 'projects' };
  if (clean === '/contact') return { page: 'contact' };
  if (clean.startsWith('/projects/')) {
    const slug = decodeURIComponent(clean.slice('/projects/'.length));
    if (slug) return { page: 'project', slug };
  }
  return { page: 'home' };
}

export function routeToPath(route: Route): string {
  switch (route.page) {
    case 'home':
      return '/';
    case 'projects':
      return '/projects';
    case 'contact':
      return '/contact';
    case 'project':
      return `/projects/${route.slug}`;
  }
}

export function useRouter() {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to: string) => {
    if (typeof window === 'undefined') return;
    const normalized = to.startsWith('/') ? to : `/${to}`;
    if (normalized === window.location.pathname) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.history.pushState({}, '', normalized);
    setPathname(normalized);
  }, []);

  return {
    pathname,
    route: parsePath(pathname),
    navigate,
  };
}
