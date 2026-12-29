import { useLang } from '../../context/LangContext';
import { AdminTitle, RowActions, useAction, useTable } from './shared';
import { useUi } from '../../context/UiContext';
import { cx } from '../../lib/utils';
import { api } from '../../lib/api';
import { Button, EmptyState } from '../../components/ui';

export function AdminMessages() {
  const { L, lang } = useLang();
  const [messages, reload] = useTable('messages');
  const { confirm } = useUi();
  const { run } = useAction();
  return messages ? (
    <>
      <AdminTitle title="Messages" />
      <ul className="grid gap-4">
        {messages.map((n) => (
          <li key={n.id} className={cx('card p-5', n.handled && 'opacity-65')}>
            <div className="flex flex-wrap justify-between gap-3">
              <div>
                <p className="font-semibold">{n.subject || L('Sans sujet', 'No subject')}</p>
                <p className="text-sm text-muted">
                  {n.name}
                  {' · '}
                  <a className="underline" href={`mailto:${encodeURIComponent(n.email)}`}>
                    {n.email}
                  </a>
                  {' · '}
                  {new Date(n.created_at).toLocaleString(lang)}
                </p>
              </div>
              <RowActions
                name={n.subject}
                onDelete={async () => {
                  (await confirm(L('Supprimer ce message ?', 'Delete this message?'))) &&
                    (await run(
                      async () => {
                        await api.remove('messages', n.id);
                        await reload();
                      },
                      L('Message supprimé.', 'Message deleted.'),
                    ));
                }}
              />
            </div>
            <p className="my-4 whitespace-pre-wrap leading-relaxed">{n.body}</p>
            <Button
              small
              variant="outline"
              onClick={() =>
                ((e) =>
                  run(async () => {
                    await api.update('messages', e.id, {
                      handled: !e.handled,
                    });
                    await reload();
                  }))(n)
              }
            >
              {n.handled
                ? L('Marquer à traiter', 'Mark as pending')
                : L('Marquer comme traité', 'Mark as handled')}
            </Button>
          </li>
        ))}
      </ul>
      {!messages.length && <EmptyState>{L('Aucun message reçu.', 'No messages yet.')}</EmptyState>}
    </>
  ) : null;
}
