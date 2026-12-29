import { createContext, useCallback, useContext, useRef, useState } from 'react';
import { useLang } from './LangContext';
import { cx } from '../lib/utils';
import { Modal } from '../components/Modal';
import { Button } from '../components/ui';

export const UiContext = createContext(null);

export function UiProvider({ children }) {
  const { L } = useLang();
  const [notice, setNotice] = useState(null);
  const [question, setQuestion] = useState(null);
  const ref = useRef(0);
  const toast = useCallback((e, t) => {
    clearTimeout(ref.current);
    setNotice({
      m: e,
      bad: t,
      k: Date.now(),
    });
    ref.current = window.setTimeout(() => setNotice(null), 5e3);
  }, []);
  const confirm = useCallback(
    (e) =>
      new Promise((t) =>
        setQuestion({
          text: e,
          done: t,
        }),
      ),
    [],
  );
  const answer = (e) => {
    question?.done(e);
    setQuestion(null);
  };
  return (
    <UiContext.Provider
      value={{
        toast,
        confirm,
      }}
    >
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed inset-x-4 bottom-6 z-[60] grid place-items-center"
      >
        {notice && (
          <p
            key={notice.k}
            className={cx(
              'pop card max-w-md px-5 py-3 text-sm font-semibold shadow-2xl',
              notice.bad ? '!border-[var(--err)]' : '!border-brand-light',
            )}
          >
            {notice.m}
          </p>
        )}
      </div>
      <Modal open={!!question} onClose={() => answer(false)} title={L('Confirmer', 'Confirm')}>
        <p className="text-muted">{question?.text}</p>
        <div className="mt-7 flex flex-wrap justify-end gap-3">
          <Button variant="outline" onClick={() => answer(false)}>
            {L('Annuler', 'Cancel')}
          </Button>
          <Button onClick={() => answer(true)}>{L('Confirmer', 'Confirm')}</Button>
        </div>
      </Modal>
    </UiContext.Provider>
  );
}

export const useUi = () => useContext(UiContext);
