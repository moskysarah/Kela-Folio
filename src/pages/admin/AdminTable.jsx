import { useState } from 'react';
import { Plus } from 'lucide-react';
import { SCREENS } from './screens';
import { useLang } from '../../context/LangContext';
import { useContent } from '../../context/ContentContext';
import { useUi } from '../../context/UiContext';
import { AdminTitle, EditModal, RowActions, useAction, withIdAndSlug } from './shared';
import { api } from '../../lib/api';
import { Button, DemoBadge, EmptyState, Media } from '../../components/ui';

export function AdminTable({ screen }) {
  const config = SCREENS[screen];
  const { L, T } = useLang();
  const content = useContent();
  const { confirm } = useUi();
  const { run } = useAction();
  const [editing, setEditing] = useState(null);
  const rows = content[config.table];
  const nameOf = (e) => {
    const n = e[config.label];
    return typeof n == 'string' ? n : T(n);
  };
  const save = async (e) => {
    config.table === 'testimonials' &&
      e.rating != null &&
      (e = {
        ...e,
        rating: Math.min(5, Math.max(1, Number(e.rating))),
      });
    await api.save(config.table, withIdAndSlug(e));
    await content.reload(config.table);
  };
  const remove = async (e) => {
    (await confirm(`${L('Supprimer définitivement', 'Permanently delete')} « ${nameOf(e)} » ?`)) &&
      (await run(
        async () => {
          await api.remove(config.table, e.id);
          await content.reload(config.table);
        },
        L('Élément supprimé.', 'Item deleted.'),
      ));
  };
  return (
    <>
      <AdminTitle title={T(config.title)}>
        <Button onClick={() => setEditing(config.blank(rows.length + 1))}>
          <Plus size={17} />
          {T(config.add)}
        </Button>
      </AdminTitle>
      {config.note && <p className="mb-6 max-w-2xl text-muted">{T(config.note)}</p>}
      <ul className="grid gap-3">
        {rows.map((e) => (
          <li key={e.id} className="card flex items-center gap-4 !rounded-2xl p-4">
            {typeof e.image == 'string' && (
              <Media src={e.image} alt="" className="hidden h-14 w-20 rounded-lg object-cover sm:block" />
            )}
            <div className="min-w-0 flex-1">
              <p className="font-semibold">{nameOf(e)}</p>
              <p className="mt-1 flex flex-wrap gap-2 text-sm text-muted">
                {'published' in e && (
                  <span>{e.published ? L('Publié', 'Published') : L('Brouillon', 'Draft')}</span>
                )}
                {!!e.is_demo && <DemoBadge />}
              </p>
            </div>
            <RowActions name={nameOf(e)} onEdit={() => setEditing(e)} onDelete={() => remove(e)} />
          </li>
        ))}
      </ul>
      {!rows.length && (
        <EmptyState>
          {L('Rien pour le moment. Ajoutez le premier élément.', 'Nothing yet. Add the first item.')}
        </EmptyState>
      )}
      {editing && (
        <EditModal
          title={editing.id ? L('Modifier', 'Edit') : T(config.add)}
          fields={config.fields}
          value={editing}
          onClose={() => setEditing(null)}
          onSave={save}
          folder={config.table}
        />
      )}
    </>
  );
}
