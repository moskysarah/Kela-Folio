import { useId, useState } from 'react';
import { ChevronDown, ChevronUp, Plus, Trash, Upload } from 'lucide-react';
import { useLang } from '../../context/LangContext';
import { useUi } from '../../context/UiContext';
import { Button, Media } from '../../components/ui';
import { api } from '../../lib/api';
import { errorMessage } from '../../lib/errors';

export const label = (fr, en) => ({
  fr,
  en,
});

export const emptyBi = () => ({
  fr: '',
  en: '',
});

export function Fields({ fields, value, onChange, bucket = 'media', folder = 'site' }) {
  return (
    <div className="grid gap-5">
      {fields.map((field2) => (
        <FieldInput
          key={field2.key}
          f={field2}
          v={value[field2.key]}
          set={(r) =>
            onChange({
              ...value,
              [field2.key]: r,
            })
          }
          bucket={bucket}
          folder={folder}
        />
      ))}
    </div>
  );
}

export function FieldInput({ f: f2, v, set, bucket, folder }) {
  const { L, T } = useLang();
  const { toast } = useUi();
  const id = useId();
  const [uploading, setUploading] = useState(false);
  const labelElement = (
    <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">
      {T(f2.label)}
      {f2.required && ' *'}
    </label>
  );
  const hintElement = f2.hint && <p className="mt-1.5 text-sm text-muted">{T(f2.hint)}</p>;
  if (f2.type === 'group') {
    return (
      <fieldset className="rounded-[22px] border border-line p-5">
        <legend className="px-2 font-display text-lg font-semibold">{T(f2.label)}</legend>
        <Fields fields={f2.fields} value={v ?? {}} onChange={set} bucket={bucket} folder={folder} />
      </fieldset>
    );
  }
  if (f2.type === 'list') {
    const s = v ?? [];
    const handle = (e, t) => {
      const items = [...s];
      [items[e], items[e + t]] = [items[e + t], items[e]];
      set(items);
    };
    const text = 'grid size-9 place-items-center rounded-full bg-soft disabled:opacity-30';
    return (
      <fieldset className="rounded-[22px] border border-line p-5">
        <legend className="px-2 font-display text-lg font-semibold">{T(f2.label)}</legend>
        <div className="grid gap-3">
          {s.map((t, index) => (
            <details key={index} className="rounded-2xl border border-line bg-bg p-4">
              <summary className="cursor-pointer font-semibold">{f2.name?.(t) || `${index + 1}`}</summary>
              <div className="mt-4">
                <Fields
                  fields={f2.fields}
                  value={t}
                  onChange={(e) => set(s.map((t, index2) => (index2 === index ? e : t)))}
                  bucket={bucket}
                  folder={folder}
                />
              </div>
              <div className="mt-4 flex gap-2">
                <button
                  type="button"
                  className={text}
                  disabled={!index}
                  onClick={() => handle(index, -1)}
                  aria-label={L('Monter', 'Move up')}
                >
                  <ChevronUp size={16} />
                </button>
                <button
                  type="button"
                  className={text}
                  disabled={index === s.length - 1}
                  onClick={() => handle(index, 1)}
                  aria-label={L('Descendre', 'Move down')}
                >
                  <ChevronDown size={16} />
                </button>
                <button
                  type="button"
                  className={text}
                  onClick={() => set(s.filter((e, index2) => index2 !== index))}
                  aria-label={L('Retirer', 'Remove')}
                >
                  <Trash size={16} />
                </button>
              </div>
            </details>
          ))}
        </div>
        <Button small variant="outline" className="mt-4" onClick={() => set([...s, f2.blank()])}>
          <Plus size={16} />
          {L('Ajouter', 'Add')}
        </Button>
      </fieldset>
    );
  }
  if (f2.type === 'bool') {
    return (
      <label className="flex min-h-11 items-center gap-3 font-semibold">
        <input
          type="checkbox"
          checked={!!v}
          onChange={(event) => set(event.target.checked)}
          className="size-5 accent-[#6630cb]"
        />
        <span>
          {T(f2.label)}
          {f2.hint && <span className="block text-sm font-normal text-muted">{T(f2.hint)}</span>}
        </span>
      </label>
    );
  }
  if (f2.type.startsWith('bi')) {
    const r = v ?? emptyBi();
    const i = f2.type !== 'bi';
    return (
      <div>
        <p className="mb-1.5 text-sm font-semibold">
          {T(f2.label)}
          {f2.required && ' *'}
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {['fr', 'en'].map((t) =>
            i ? (
              <textarea
                key={t}
                rows={f2.type === 'bimd' ? 9 : 3}
                aria-label={`${T(f2.label)} (${t})`}
                placeholder={t.toUpperCase()}
                value={r[t]}
                onChange={(event) =>
                  set({
                    ...r,
                    [t]: event.target.value,
                  })
                }
                className="input"
              />
            ) : (
              <input
                key={t}
                aria-label={`${T(f2.label)} (${t})`}
                placeholder={t.toUpperCase()}
                value={r[t]}
                onChange={(event) =>
                  set({
                    ...r,
                    [t]: event.target.value,
                  })
                }
                className="input"
              />
            ),
          )}
        </div>
        {f2.type === 'bimd' && (
          <p className="mt-1.5 text-sm text-muted">
            {L(
              'Mise en forme : ## titre, **gras**, - liste, [texte](https://…)',
              'Formatting: ## heading, **bold**, - list, [text](https://…)',
            )}
          </p>
        )}
        {hintElement}
      </div>
    );
  }
  if (f2.type === 'select') {
    return (
      <div>
        {labelElement}
        <select
          id={id}
          value={String(v ?? '')}
          onChange={(event) => set(event.target.value)}
          className="input"
        >
          {f2.options.map((option) => (
            <option key={option.value} value={option.value}>
              {T(option.label)}
            </option>
          ))}
        </select>
        {hintElement}
      </div>
    );
  }
  if (['image', 'video', 'file'].includes(f2.type)) {
    const p = String(v ?? '');
    const submit = async (e) => {
      if (e) {
        setUploading(true);
        try {
          set(await api.upload(e, bucket, folder));
        } catch (error) {
          toast(T(errorMessage(error)), true);
        }
        setUploading(false);
      }
    };
    return (
      <div>
        {labelElement}
        <div className="flex items-start gap-4 max-sm:flex-col">
          {f2.type === 'image' && (
            <Media src={p} alt="" className="h-20 w-28 shrink-0 rounded-xl object-cover" />
          )}
          <div className="w-full min-w-0 flex-1">
            <input
              id={id}
              value={p.startsWith('data:') ? L('Image envoyée', 'Uploaded image') : p}
              readOnly={p.startsWith('data:')}
              onChange={(event) => set(event.target.value.trim())}
              placeholder="https://…"
              className="input"
            />
            <div className="mt-2 flex flex-wrap gap-2">
              <label className="btn btn-outline btn-sm cursor-pointer">
                <Upload size={15} />
                {uploading ? L('Envoi…', 'Uploading…') : L('Envoyer un fichier', 'Upload a file')}
                <input
                  type="file"
                  disabled={uploading}
                  accept={
                    f2.type === 'image'
                      ? 'image/jpeg,image/png,image/webp'
                      : f2.type === 'video'
                        ? 'video/mp4,video/webm'
                        : undefined
                  }
                  className="sr-only"
                  onChange={(event) => {
                    submit(event.target.files?.[0]);
                    event.target.value = '';
                  }}
                />
              </label>
              {p && (
                <button type="button" onClick={() => set('')} className="px-3 text-sm text-muted underline">
                  {L('Retirer', 'Remove')}
                </button>
              )}
            </div>
          </div>
        </div>
        {hintElement ??
          (f2.type === 'video' && (
            <p className="mt-1.5 text-sm text-muted">
              {L('Lien YouTube, ou fichier MP4 / WebM.', 'YouTube link, or MP4 / WebM file.')}
            </p>
          ))}
      </div>
    );
  }
  return (
    <div>
      {labelElement}
      <input
        id={id}
        type={f2.type}
        min={f2.type === 'number' ? 0 : undefined}
        value={String(v ?? '')}
        onChange={(event) =>
          set(
            f2.type === 'number'
              ? event.target.value === ''
                ? null
                : Math.max(0, Math.round(Number(event.target.value)))
              : event.target.value,
          )
        }
        className="input"
      />
      {hintElement}
    </div>
  );
}
