import { Link } from 'react-router-dom';
import { useLang } from '../../context/LangContext';
import { useUi } from '../../context/UiContext';
import { useContent } from '../../context/ContentContext';
import { AdminTitle, useTable } from './shared';
import { DEMO } from '../../lib/config';
import { Button } from '../../components/ui';
import { resetDemo } from '../../lib/demoApi';

export function AdminHome() {
  const { L } = useLang();
  const { confirm } = useUi();
  const { courses, lessons, posts, testimonials } = useContent();
  const [profiles] = useTable('profiles');
  const [enrollments] = useTable('enrollments');
  const [messages] = useTable('messages');
  const stats = [
    [L('Apprenants', 'Learners'), profiles?.filter((e) => e.role === 'learner').length, 'learners'],
    [L('Inscriptions aux formations', 'Course enrolments'), enrollments?.length, 'learners'],
    [L('Formations', 'Courses'), courses.length, 'courses'],
    [L('Leçons', 'Lessons'), lessons.length, 'courses'],
    [L('Articles', 'Articles'), posts.length, 'posts'],
    [L('Messages à traiter', 'Pending messages'), messages?.filter((e) => !e.handled).length, 'messages'],
  ];
  const demoCount = [...courses, ...posts, ...testimonials].filter((e) => e.is_demo).length;
  return (
    <>
      <AdminTitle title={L('Tableau de bord', 'Dashboard')} />
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map(([e, t, n]) => (
          <Link key={e} to={`/admin/${n}`} className="card p-6 hover:border-accent">
            <span className="font-display text-4xl font-semibold">{t ?? '…'}</span>
            <span className="mt-1 block text-muted">{e}</span>
          </Link>
        ))}
      </div>
      {demoCount > 0 && (
        <div className="card mt-6 p-6">
          <p>
            {L(
              `${demoCount} contenus portent encore l’étiquette « Démo ». Remplacez-les ou supprimez-les avant l’ouverture au public.`,
              `${demoCount} items still carry the “Demo” tag. Replace or delete them before opening to the public.`,
            )}
          </p>
        </div>
      )}
      {DEMO && (
        <Button
          small
          variant="outline"
          className="mt-6"
          onClick={async () => {
            (await confirm(
              L(
                'Effacer tous vos essais et rétablir la démonstration ?',
                'Erase all your tests and restore the demo?',
              ),
            )) && resetDemo();
          }}
        >
          {L('Réinitialiser la démonstration', 'Reset the demo')}
        </Button>
      )}
    </>
  );
}
