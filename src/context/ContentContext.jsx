import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { useAuth } from './AuthContext';
import { api } from '../lib/api';

export const TABLES = ['categories', 'courses', 'modules', 'lessons', 'faqs', 'posts', 'testimonials', 'kb'];

export const ContentContext = createContext(null);

export function ContentProvider({ children, loading, failed: renderError }) {
  const { user, ready } = useAuth();
  const role = user?.role;
  const [data, setData] = useState(null);
  const [failed, setFailed] = useState(false);
  const load = useCallback(async (e) => {
    const t = await Promise.all(
      e.map(async (e) => [e, e === 'site' ? (await api.list('site'))[0]?.data : await api.list(e)]),
    );
    if (t.some(([e, t]) => e === 'site' && !t)) {
      throw Error('Contenu du site absent : exécutez supabase/seed.sql');
    }
    setData((e) => ({
      ...e,
      ...Object.fromEntries(t),
    }));
  }, []);
  const loadAll = useCallback(() => {
    setFailed(false);
    load(['site', ...TABLES]).catch((e) => {
      console.error(e);
      setFailed(true);
    });
  }, [load]);
  useEffect(() => {
    ready && loadAll();
  }, [ready, role, loadAll]);
  return failed && !data ? (
    <>{renderError(loadAll)}</>
  ) : data ? (
    <ContentContext.Provider
      value={{
        ...data,
        reload: (...e) => load(e),
      }}
    >
      {children}
    </ContentContext.Provider>
  ) : (
    <>{loading}</>
  );
}

export const useContent = () => useContext(ContentContext);
