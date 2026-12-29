import { useEffect, useRef, useState } from 'react';
import { MessageCircle, SendHorizontal, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLang } from '../context/LangContext';
import { useContent } from '../context/ContentContext';
import { answerQuestion } from '../lib/assistant';
import { CHAT_AI } from '../lib/config';
import { cx } from '../lib/utils';

export function Assistant() {
  const { L, T, lang } = useLang();
  const { kb, faqs, courses, categories, site } = useContent();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [question, setQuestion] = useState('');
  const [busy, setBusy] = useState(false);
  const ref = useRef(null);
  const ref2 = useRef(null);
  const ref3 = useRef(null);
  useEffect(() => {
    ref.current?.scrollIntoView({
      block: 'nearest',
    });
  }, [messages, busy]);
  useEffect(() => {
    open && ref2.current?.focus();
  }, [open]);
  const close = () => {
    setOpen(false);
    ref3.current?.focus();
  };
  const ask = async (e) => {
    const t = e.trim();
    if (!t || busy) {
      return;
    }
    setQuestion('');
    setBusy(true);
    setMessages((e) => [
      ...e,
      {
        me: true,
        text: t,
      },
    ]);
    const s = await answerQuestion(t, {
      kb,
      faqs,
      courses: courses.filter((course) => course.published),
      categories,
      lang,
    });
    setMessages((e) => [
      ...e,
      {
        me: false,
        ...s,
      },
    ]);
    setBusy(false);
  };
  const suggestions = [
    ...kb.slice(0, 2).map((e) => T(e.question)),
    ...faqs.slice(2, 4).map((faq) => T(faq.question)),
  ];
  const bubble = 'max-w-[86%] rounded-[18px] px-4 py-3 text-[.93rem] leading-relaxed';
  return (
    <>
      {open && (
        <section
          role="dialog"
          aria-label={L('Assistant', 'Assistant')}
          onKeyDown={(event) => event.key === 'Escape' && close()}
          className="pop card fixed inset-x-3 bottom-24 z-50 flex h-[min(560px,calc(100dvh-130px))] flex-col overflow-hidden shadow-2xl shadow-brand/30 sm:left-auto sm:right-6 sm:w-[390px]"
        >
          <div className="grad flex items-center justify-between px-5 py-4">
            <div>
              <p className="font-display text-lg font-semibold">{L('Assistant', 'Assistant')}</p>
              <p className="text-xs text-white/85">
                {CHAT_AI
                  ? L('Réponses générées par IA, à vérifier', 'AI-generated answers, please verify')
                  : L('Réponses automatiques, sans IA', 'Automated answers, no AI')}
              </p>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label={L('Fermer', 'Close')}
              className="grid size-10 place-items-center rounded-full bg-white/15"
            >
              <X size={18} />
            </button>
          </div>
          <div aria-live="polite" className="flex flex-1 flex-col gap-3 overflow-y-auto p-4">
            <p className={cx(bubble, 'bg-soft')}>
              {L(
                `Bonjour ! Je réponds à vos questions sur ${site.brand} : formations, inscription, espace apprenant.`,
                `Hello! I can answer your questions about ${site.brand}: courses, registration, learner space.`,
              )}
            </p>
            {messages.map((message, index) =>
              message.me ? (
                <p key={index} className={cx(bubble, 'grad self-end')}>
                  {message.text}
                </p>
              ) : (
                <div key={index} className={cx(bubble, 'bg-soft')}>
                  {message.text ??
                    L(
                      'Je n’ai pas trouvé de réponse à cette question. Écrivez directement à la formatrice.',
                      'I could not find an answer to that. Please write directly to the instructor.',
                    )}
                  {(!message.text || message.link) && (
                    <Link
                      to={message.link?.to ?? '/contact'}
                      onClick={() => setOpen(false)}
                      className="mt-2 block font-semibold text-accent underline"
                    >
                      {message.link?.label ?? L('Ouvrir la page Contact', 'Open the Contact page')}
                    </Link>
                  )}
                </div>
              ),
            )}
            {busy && <p className={cx(bubble, 'bg-soft text-muted')}>{L('Recherche…', 'Searching…')}</p>}
            {!messages.length && (
              <div className="mt-1 grid gap-2">
                {suggestions.map((e) => (
                  <button
                    key={e}
                    type="button"
                    onClick={() => ask(e)}
                    className="rounded-2xl border border-line px-4 py-2.5 text-left text-sm hover:border-accent hover:text-accent"
                  >
                    {e}
                  </button>
                ))}
              </div>
            )}
            <div ref={ref} />
          </div>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              ask(question);
            }}
            className="flex gap-2 border-t border-line p-3"
          >
            <input
              ref={ref2}
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              maxLength={500}
              aria-label={L('Votre question', 'Your question')}
              placeholder={L('Votre question…', 'Your question…')}
              className="input !min-h-11 !rounded-full"
            />
            <button
              type="submit"
              disabled={!question.trim() || busy}
              aria-label={L('Envoyer', 'Send')}
              className="grad grid size-11 shrink-0 place-items-center rounded-full"
            >
              <SendHorizontal size={18} />
            </button>
          </form>
        </section>
      )}
      <button
        ref={ref3}
        type="button"
        aria-expanded={open}
        aria-label={
          open ? L('Fermer l’assistant', 'Close assistant') : L('Ouvrir l’assistant', 'Open assistant')
        }
        onClick={() => (open ? close() : setOpen(true))}
        className="grad fixed bottom-6 right-5 z-50 grid size-15 place-items-center rounded-full shadow-xl shadow-brand/50 transition hover:scale-105"
      >
        {open ? <X /> : <MessageCircle />}
      </button>
    </>
  );
}
