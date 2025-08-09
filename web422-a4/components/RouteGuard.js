import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { isAuthenticated } from '@/lib/authenticate';
import { useAtom } from 'jotai';
import { favouritesAtom, searchHistoryAtom } from '@/store';
import { getFavourites, getHistory } from '@/lib/userData';

export default function RouteGuard({ children }) {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);
  const [, setFavourites] = useAtom(favouritesAtom);
  const [, setHistory] = useAtom(searchHistoryAtom);
  const PUBLIC_PATHS = ['/login', '/register'];

  async function hydrate() {
    try { setFavourites(await getFavourites()); } catch { setFavourites([]); }
    try { setHistory(await getHistory()); } catch { setHistory([]); }
  }

  useEffect(() => {
    check(router.pathname);
    const onStart = () => setAuthorized(false);
    const onDone = (url) => check(url);
    router.events.on('routeChangeStart', onStart);
    router.events.on('routeChangeComplete', onDone);
    return () => {
      router.events.off('routeChangeStart', onStart);
      router.events.off('routeChangeComplete', onDone);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function check(url) {
    const path = (typeof url === 'string' ? url : router.pathname).split('?')[0];
    const authed = isAuthenticated();
    console.log(`RouteGuard checking path: ${path}, authed: ${authed}`);

    if (!authed && !PUBLIC_PATHS.includes(path)) {
      setAuthorized(false);
      router.push('/login');
    } else {
      setAuthorized(true);    // render immediately
      if (authed) await hydrate();
    }
  }

  return authorized && children;
}
