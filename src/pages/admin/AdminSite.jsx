import { useState } from 'react';
import { useLang } from '../../context/LangContext';
import { useContent } from '../../context/ContentContext';
import { AdminTitle, useAction } from './shared';
import { Fields } from './fields';
import { siteFields } from './screens';
import { Button } from '../../components/ui';
import { api } from '../../lib/api';

export function AdminSite() {
  const { L } = useLang();
  const { site, reload } = useContent();
  const { run, busy } = useAction();
  const [draft, setDraft] = useState(site);
  const changed = draft !== site;
  return (
    <>
      <AdminTitle title={L('Profil et site', 'Profile and site')} />
      <Fields fields={siteFields} value={draft} onChange={setDraft} />
      <div className="sticky bottom-4 mt-8 flex justify-start">
        <Button
          busy={busy}
          disabled={!changed}
          className="shadow-xl"
          onClick={() =>
            run(async () => {
              await api.save('site', {
                id: 'main',
                data: draft,
              });
              await reload('site');
            })
          }
        >
          {L('Enregistrer les modifications', 'Save changes')}
        </Button>
      </div>
    </>
  );
}
