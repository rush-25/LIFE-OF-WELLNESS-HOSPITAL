import { useCallback, useEffect, useState } from 'react';
import { RoutePath } from '../types/navigation';
import { parseHashToRoute } from '../utils/helpers';

export function useNavigation() {
  const [route, setRoute] = useState<RoutePath>(() => parseHashToRoute());

  const navigate = useCallback((nextRoute: RoutePath) => {
    setRoute(nextRoute);
    const targetHash = nextRoute === '/' ? '' : `#${nextRoute}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash || window.location.pathname);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashToRoute());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', onHashChange);
    window.addEventListener('popstate', onHashChange);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      window.removeEventListener('popstate', onHashChange);
    };
  }, []);

  return { route, navigate };
}
