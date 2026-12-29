import { useCallback, useEffect, useState } from 'react';
import { Pencil, Trash } from 'lucide-react';
import { cx, newId, slugify } from '../../lib/utils';
import { useLang } from '../../context/LangContext';
import { useUi } from '../../context/UiContext';
import { errorMessage } from '../../lib/errors';
import { Modal } from '../../components/Modal';
import { Fields } from './fields';
import { Button } from '../../components/ui';
import { api } from '../../lib/api';

export const AdminTitle = ({ title, children }) => (
  <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
    <h1 className="text-3xl">{title}</h1>
    <div className="flex flex-wrap gap-3">{children}</div>
  </div>
);

export const withIdAndSlug = (row) => ({
  ...row,
  id: row.id ?? newId(),
  ...('slug' in row
    ? {
        slug: slugify(String(row.slug || row.title.fr)) || newId(),
      }
    : {}),
});

export function useAction() {
  const { L, T } = useLang();
  const { toast } = useUi();
  const [busy, setBusy] = useState(false);
  return {
    run: async (r, a = L('Modifications enregistrées.', 'Changes saved.')) => {
      setBusy(true);
      try {
        await r();
        a && toast(a);
        return true;
      } catch (error) {
        toast(T(errorMessage(error)), true);
        return false;
      } finally {
        setBusy(false);
      }
    },
    busy,
  };
}

export function RowActions({ onEdit, onDelete, name }) {
  const { L } = useLang();
  const buttonClass = 'grid size-11 shrink-0 place-items-center rounded-full bg-soft hover:text-accent';
  return (
    <div className="flex gap-2">
      {onEdit && (
        <button
          type="button"
          onClick={onEdit}
          aria-label={`${L('Modifier', 'Edit')} : ${name}`}
          className={buttonClass}
        >
          <Pencil size={16} />
        </button>
      )}
      <button
        type="button"
        onClick={onDelete}
        aria-label={`${L('Supprimer', 'Delete')} : ${name}`}
        className={cx(buttonClass, 'hover:!text-[var(--err)]')}
      >
        <Trash size={16} />
      </button>
    </div>
  );
}

export function EditModal({ title, fields, value, onClose, onSave, bucket, folder }) {
  const { L, T } = useLang();
  const { toast } = useUi();
  const { run, busy } = useAction();
  const [draft, setDraft] = useState(value);
  return (
    <Modal open onClose={onClose} title={title} wide>
      <Fields fields={fields} value={draft} onChange={setDraft} bucket={bucket} folder={folder} />
      <div className="mt-7 flex justify-end gap-3">
        <Button variant="outline" onClick={onClose}>
          {L('Annuler', 'Cancel')}
        </Button>
        <Button
          onClick={async () => {
            const e = (function (e, t) {
              for (let n of e) {
                if (!n.required) {
                  continue;
                }
                const e = t[n.key];
                if (n.type.startsWith('bi') ? !e?.fr?.trim() : !String(e ?? '').trim()) {
                  return n.label;
                }
              }
              return null;
            })(fields, draft);
            if (e) {
              return toast(`${L('Champ à remplir', 'Required field')} : ${T(e)}`, true);
            }
            (await run(() =>
              onSave(
                'position' in draft
                  ? {
                      ...draft,
                      position: draft.position ?? 0,
                    }
                  : draft,
              ),
            )) && onClose();
          }}
          busy={busy}
        >
          {L('Enregistrer', 'Save')}
        </Button>
      </div>
    </Modal>
  );
}

export function useTable(name) {
  const { toast } = useUi();
  const { T } = useLang();
  const [rows, setRows] = useState(null);
  const a = useCallback(async () => {
    try {
      setRows(await api.list(name));
    } catch (error) {
      toast(T(errorMessage(error)), true);
      setRows([]);
    }
  }, [name]);
  useEffect(() => {
    a();
  }, [a]);
  return [rows, a];
}
