import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api } from '../lib/api';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [state, setState] = useState({
    user: null,
    ready: false,
    enrollments: [],
    progress: [],
  });
  const refresh = useCallback(async () => {
    try {
      const e = await api.me();
      const [t, r] = e
        ? await Promise.all([
            api.list('enrollments', {
              user_id: e.id,
            }),
            api.list('progress', {
              user_id: e.id,
            }),
          ])
        : [[], []];
      setState({
        user: e,
        enrollments: t,
        progress: r,
        ready: true,
      });
    } catch (error) {
      console.error(error);
      setState((e) => ({
        ...e,
        ready: true,
      }));
    }
  }, []);
  useEffect(
    () => (
      refresh(),
      api.onAuth((e) => {
        ['SIGNED_IN', 'SIGNED_OUT', 'USER_UPDATED'].includes(e) && refresh();
      })
    ),
    [refresh],
  );
  const enroll = async (e) => {
    state.user &&
      (state.enrollments.some((enrollment) => enrollment.course_id === e) ||
        (await api.insert('enrollments', {
          user_id: state.user.id,
          course_id: e,
        })),
      await refresh());
  };
  const setDone = async (e, n, i) => {
    if (!state.user) {
      return;
    }
    const a = state.progress.find((item) => item.lesson_id === n);
    i &&
      !a &&
      (await api.insert('progress', {
        user_id: state.user.id,
        course_id: e,
        lesson_id: n,
      }));
    !i && a && (await api.remove('progress', a.id));
    await refresh();
  };
  const visit = (e, r) => {
    const i = state.enrollments.find((enrollment) => enrollment.course_id === e);
    i &&
      i.last_lesson_id !== r &&
      (setState((e) => ({
        ...e,
        enrollments: e.enrollments.map((enrollment) =>
          enrollment.id === i.id
            ? {
                ...enrollment,
                last_lesson_id: r,
              }
            : enrollment,
        ),
      })),
      api
        .update('enrollments', i.id, {
          last_lesson_id: r,
        })
        .catch(console.error));
  };
  return (
    <AuthContext.Provider
      value={{
        ...state,
        refresh,
        enroll,
        setDone,
        visit,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
