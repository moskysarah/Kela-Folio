import { useState } from 'react';
import { useLang } from '../../context/LangContext';
import { useContent } from '../../context/ContentContext';
import { AdminTitle, useTable } from './shared';
import { Avatar, EmptyState, ProgressBar } from '../../components/ui';
import { courseProgress } from '../../lib/utils';

export function AdminLearners() {
  const { L, T, lang } = useLang();
  const { courses, lessons } = useContent();
  const [profiles] = useTable('profiles');
  const [enrollments] = useTable('enrollments');
  const [progress] = useTable('progress');
  const [query, setQuery] = useState('');
  if (!profiles || !enrollments || !progress) {
    return <p className="text-muted">{L('Chargement…', 'Loading…')}</p>;
  }
  const learners = profiles.filter(
    (e) =>
      e.role === 'learner' &&
      `${e.first_name} ${e.last_name} ${e.email}`.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <>
      <AdminTitle title={L('Apprenants', 'Learners')} />
      <input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        aria-label={L('Rechercher un apprenant', 'Search learners')}
        placeholder={L('Nom ou e-mail…', 'Name or email…')}
        className="input mb-6 max-w-md"
      />
      <ul className="grid gap-4">
        {learners.map((a) =>
          ((a, o, s) => (
            <li key={a.id} className="card p-5">
              <div className="flex flex-wrap items-center gap-4">
                <Avatar src={a.avatar} name={`${a.first_name} ${a.last_name}`} className="size-12" />
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">
                    {a.first_name} {a.last_name}
                  </p>
                  <p className="break-all text-sm text-muted">{a.email}</p>
                </div>
                <p className="text-sm text-muted">
                  {L('Inscription', 'Joined')}
                  {' : '}
                  {new Date(a.created_at).toLocaleDateString(lang)}
                </p>
              </div>
              {o.length ? (
                <ul className="mt-5 grid gap-4 border-t border-line pt-5">
                  {o.map((e) => {
                    const course = courses.find((course2) => course2.id === e.course_id);
                    if (!course) {
                      return null;
                    }
                    const percent = courseProgress(course.id, lessons, s);
                    return (
                      <li key={e.id}>
                        <p className="mb-2 flex justify-between gap-3 text-sm">
                          <span>{T(course.title)}</span>
                          <b>
                            {percent}
                            {' %'}
                          </b>
                        </p>
                        <ProgressBar value={percent} label={T(course.title)} />
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className="mt-4 text-sm text-muted">{L('Aucune formation suivie.', 'No course taken.')}</p>
              )}
            </li>
          ))(
            a,
            enrollments.filter((e) => e.user_id === a.id),
            progress.filter((e) => e.user_id === a.id),
          ),
        )}
      </ul>
      {!learners.length && <EmptyState>{L('Aucun apprenant trouvé.', 'No learner found.')}</EmptyState>}
    </>
  );
}
