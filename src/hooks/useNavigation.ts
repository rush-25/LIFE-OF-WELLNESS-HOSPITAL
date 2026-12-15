import { useCallback, useEffect, useState } from 'react';
import { RoutePath } from '../types/navigation';
import { parseCurrentRoute } from '../utils/helpers';

export function useNavigation() {
  const [route, setRoute] = useState<RoutePath>(() => parseCurrentRoute());

  const navigate = useCallback((nextRoute: RoutePath) => {
    setRoute(nextRoute);
    if (window.location.pathname !== nextRoute || window.location.hash) {
      window.history.pushState(null, '', nextRoute);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    // Normalize legacy hash URLs (#/about -> /about) for clean SEO URLs
    if (window.location.hash.startsWith('#/')) {
      const cleanRoute = parseCurrentRoute();
      window.history.replaceState(null, '', cleanRoute);
      setRoute(cleanRoute);
    }

    const onRouteChange = () => {
      setRoute(parseCurrentRoute());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', onRouteChange);
    window.addEventListener('popstate', onRouteChange);
    return () => {
      window.removeEventListener('hashchange', onRouteChange);
      window.removeEventListener('popstate', onRouteChange);
    };
  }, []);

  return { route, navigate };
}
