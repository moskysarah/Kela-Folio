import { useState } from 'react';
import { useLang } from '../context/LangContext';
import { useContent } from '../context/ContentContext';
import { useUi } from '../context/UiContext';
import { Page } from '../components/layout';
import { Button, EmptyState, Field, Heading } from '../components/ui';
import { api } from '../lib/api';
import { errorMessage } from '../lib/errors';

export function Contact() {
  const { L, T } = useLang();
  const { site } = useContent();
  const { toast } = useUi();
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  return (
    <Page>
      <div className="grid gap-12 lg:grid-cols-[.8fr_1fr]">
        <div>
          <Heading
            as="h1"
            pill="Contact"
            a={L('Parlons de votre', 'Let’s talk about your')}
            hl={L('projet', 'project')}
          />
          <p className="mt-5 max-w-md leading-relaxed text-muted">
            {L(
              'Une question sur une formation, une collaboration ou votre compte ? Écrivez-moi.',
              'A question about a course, a collaboration or your account? Write to me.',
            )}
          </p>
          <ul className="mt-8 grid gap-2">
            {site.contact.email && (
              <li>
                <a className="text-accent underline" href={`mailto:${site.contact.email}`}>
                  {site.contact.email}
                </a>
              </li>
            )}
            {site.contact.phone && <li>{site.contact.phone}</li>}
            {site.contact.location && <li className="text-muted">{site.contact.location}</li>}
          </ul>
        </div>
        {sent ? (
          <EmptyState
            action={
              <Button onClick={() => setSent(false)} variant="outline">
                {L('Écrire un autre message', 'Write another message')}
              </Button>
            }
          >
            {L(
              'Message envoyé. Merci, je vous réponds dès que possible.',
              'Message sent. Thank you, I will reply as soon as possible.',
            )}
          </EmptyState>
        ) : (
          <form
            onSubmit={async (event) => {
              event.preventDefault();
              const form = new FormData(event.currentTarget);
              const value = (e) => String(form.get(e) ?? '').trim();
              if (value('website')) {
                return setSent(true);
              }
              setBusy(true);
              try {
                await api.insert('messages', {
                  name: value('name'),
                  email: value('email'),
                  subject: value('subject'),
                  body: value('body'),
                });
                setSent(true);
              } catch (error) {
                toast(T(errorMessage(error)), true);
              }
              setBusy(false);
            }}
            className="card grid gap-5 p-6 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label={L('Nom', 'Name')} name="name" required maxLength={120} autoComplete="name" />
              <Field
                label={L('Adresse e-mail', 'Email address')}
                name="email"
                type="email"
                required
                maxLength={200}
                autoComplete="email"
              />
            </div>
            <Field label={L('Sujet', 'Subject')} name="subject" maxLength={200} />
            <div>
              <label htmlFor="cb" className="mb-1.5 block text-sm font-semibold">
                Message
              </label>
              <textarea id="cb" name="body" required maxLength={4e3} rows={6} className="input" />
            </div>
            <input
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden
              className="absolute -left-[9999px]"
            />
            <Button type="submit" busy={busy} arrow className="justify-self-start">
              {L('Envoyer', 'Send')}
            </Button>
          </form>
        )}
      </div>
    </Page>
  );
}
