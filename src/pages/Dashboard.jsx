import { useEffect, useState } from 'react';
import { NavLink, useNavigate, useParams } from 'react-router-dom';
import { Award, BookOpen, CircleUserRound, FolderOpen, LayoutDashboard } from 'lucide-react';
import { useLang } from '../context/LangContext';
import { useContent } from '../context/ContentContext';
import { useAuth } from '../context/AuthContext';
import { courseProgress, cx, orderedLessons } from '../lib/utils';
import { Avatar, Button, EmptyState, Field, IconCircle, Media, ProgressBar } from '../components/ui';
import { api } from '../lib/api';
import { ResourceLink } from './Learn';
import { useUi } from '../context/UiContext';
import { errorMessage } from '../lib/errors';
import { NotFound } from './NotFound';

export function CourseRow({ c: c2 }) {
  const { L, T } = useLang();
  const { lessons, modules } = useContent();
  const { progress } = useAuth();
  const percent = courseProgress(c2.id, lessons, progress);
  const courseLessons = orderedLessons(c2.id, modules, lessons);
  const doneIds = new Set(progress.map((item) => item.lesson_id));
  const courseLesson = courseLessons.find((courseLesson2) => !doneIds.has(courseLesson2.id));
  return (
    <article className="card grid items-center gap-5 p-5 sm:grid-cols-[170px_1fr_auto]">
      <Media src={c2.thumbnail} alt="" className="aspect-[1.5] w-full rounded-2xl object-cover" />
      <div>
        <h3 className="text-xl font-medium">{T(c2.title)}</h3>
        <p className="mb-3 mt-1 text-sm text-muted">
          {courseLesson
            ? `${L('Prochaine leçon', 'Next lesson')} : ${T(courseLesson.title)}`
            : L('Formation terminée', 'Course completed')}
        </p>
        <ProgressBar value={percent} label={`${L('Progression', 'Progress')} ${T(c2.title)}`} />
        <p className="mt-2 text-sm text-muted">
          {percent}
          {' % · '}
          {courseLessons.filter((courseLesson2) => doneIds.has(courseLesson2.id)).length}/
          {courseLessons.length} {L('leçons', 'lessons')}
        </p>
      </div>
      <Button to={`/learn/${c2.slug}`} small variant={courseLesson ? 'primary' : 'outline'}>
        {courseLesson ? L('Continuer', 'Continue') : L('Revoir', 'Review')}
      </Button>
    </article>
  );
}

export function MyResources({ ids }) {
  const { L, T } = useLang();
  const { courses } = useContent();
  const [resources, setResources] = useState(null);
  useEffect(() => {
    api
      .list('resources')
      .then((t) => setResources(t.filter((t) => ids.includes(t.course_id))))
      .catch(() => setResources([]));
  }, [ids.join()]);
  return resources ? (
    resources.length ? (
      <div className="grid gap-9">
        {courses
          .filter((course) => resources.some((resource) => resource.course_id === course.id))
          .map((course) => (
            <section key={course.id}>
              <h3 className="mb-4 text-lg font-medium">{T(course.title)}</h3>
              <div className="grid gap-3">
                {resources
                  .filter((resource) => resource.course_id === course.id)
                  .map((resource) => (
                    <ResourceLink key={resource.id} r={resource} />
                  ))}
              </div>
            </section>
          ))}
      </div>
    ) : (
      <EmptyState action={<Button to="/courses">{L('Voir les formations', 'Explore courses')}</Button>}>
        {L(
          'Les ressources de vos formations apparaîtront ici.',
          'Resources from your courses will appear here.',
        )}
      </EmptyState>
    )
  ) : (
    <p className="text-muted">{L('Chargement…', 'Loading…')}</p>
  );
}

export function MyProfile() {
  const { L, T } = useLang();
  const { user, refresh } = useAuth();
  const { toast, confirm } = useUi();
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  if (!user) {
    return null;
  }
  const run = async (e, n) => {
    setBusy(true);
    try {
      await e();
      await refresh();
      toast(n);
    } catch (error) {
      toast(T(errorMessage(error)), true);
    }
    setBusy(false);
  };
  const saveProfile = (t) => {
    t.preventDefault();
    const form = new FormData(t.currentTarget);
    run(
      () =>
        api.update('profiles', user.id, {
          first_name: String(form.get('first_name')).trim(),
          last_name: String(form.get('last_name')).trim(),
          goal: String(form.get('goal')).trim(),
        }),
      L('Profil enregistré.', 'Profile saved.'),
    );
  };
  const changePhoto = (t) => {
    if (t) {
      if (t.size > 2e6) {
        return toast(L('Image trop lourde : 2 Mo maximum.', 'Image too large: 2 MB maximum.'), true);
      }
      run(
        async () =>
          api.update('profiles', user.id, {
            avatar: await api.upload(t, 'avatars', user.id),
          }),
        L('Photo mise à jour.', 'Photo updated.'),
      );
    }
  };
  return (
    <div className="grid gap-6">
      <form onSubmit={saveProfile} className="card grid gap-5 p-6 sm:p-8">
        <div className="flex items-center gap-5">
          <Avatar
            src={user.avatar}
            name={`${user.first_name} ${user.last_name}`}
            className="size-20 text-xl"
          />
          <label className="btn btn-outline btn-sm cursor-pointer focus-within:outline-2">
            {L('Changer la photo', 'Change photo')}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="sr-only"
              onChange={(event) => changePhoto(event.target.files?.[0])}
            />
          </label>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            label={L('Nom', 'Last name')}
            name="last_name"
            defaultValue={user.last_name}
            required
            maxLength={80}
          />
          <Field
            label={L('Prénom', 'First name')}
            name="first_name"
            defaultValue={user.first_name}
            required
            maxLength={80}
          />
        </div>
        <Field
          label={L('Adresse e-mail', 'Email address')}
          value={user.email}
          readOnly
          className="opacity-70"
        />
        <Field label={L('Mon objectif', 'My goal')} name="goal" defaultValue={user.goal} maxLength={500} />
        <Button type="submit" busy={busy} className="justify-self-start">
          {L('Enregistrer', 'Save')}
        </Button>
      </form>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          const n = event.currentTarget;
          const r = String(new FormData(n).get('password'));
          if (r.length < 8) {
            return toast(L('8 caractères minimum.', 'At least 8 characters.'), true);
          }
          run(() => api.setPassword(r), L('Mot de passe modifié.', 'Password changed.')).then(() =>
            n.reset(),
          );
        }}
        className="card grid items-end gap-5 p-6 sm:grid-cols-[1fr_auto] sm:p-8"
      >
        <Field
          label={L('Nouveau mot de passe', 'New password')}
          name="password"
          type="password"
          autoComplete="new-password"
          required
        />
        <Button type="submit" variant="outline" disabled={busy}>
          {L('Modifier', 'Change')}
        </Button>
      </form>
      {user.role !== 'admin' && (
        <button
          type="button"
          onClick={async () => {
            if (
              await confirm(
                L(
                  'Supprimer définitivement votre compte et votre progression ?',
                  'Permanently delete your account and progress?',
                ),
              )
            ) {
              try {
                await api.deleteAccount();
                await refresh();
                navigate('/');
              } catch (error) {
                toast(T(errorMessage(error)), true);
              }
            }
          }}
          className="min-h-11 justify-self-start text-sm text-[var(--err)] underline"
        >
          {L('Supprimer mon compte', 'Delete my account')}
        </button>
      )}
    </div>
  );
}

export function Dashboard() {
  const { tab = '' } = useParams();
  const { L, T } = useLang();
  const { user, enrollments, progress } = useAuth();
  const { courses, lessons, site } = useContent();
  if (!user) {
    return null;
  }
  const myCourses = enrollments
    .map((enrollment) => courses.find((course) => course.id === enrollment.course_id))
    .filter((enrollment) => !!enrollment);
  const percentOf = (e) => courseProgress(e.id, lessons, progress);
  const inProgress = myCourses.filter((e) => percentOf(e) < 100);
  const completed = myCourses.filter((e) => percentOf(e) === 100);
  const currentCourse = inProgress[0] ?? completed[0];
  const totalLessons = lessons.filter((lesson) => myCourses.some((t) => t.id === lesson.course_id)).length;
  const tabs = [
    ['', LayoutDashboard, L('Tableau de bord', 'Dashboard')],
    ['courses', BookOpen, L('Mes formations', 'My courses')],
    ['resources', FolderOpen, L('Ressources', 'Resources')],
    ['certificates', Award, L('Certificats', 'Certificates')],
    ['profile', CircleUserRound, L('Mon profil', 'My profile')],
  ];
  if (!tabs.some((t) => t[0] === tab)) {
    return <NotFound />;
  }
  const noCourse = (
    <EmptyState
      action={
        <Button to="/courses" arrow>
          {L('Choisir une formation', 'Pick a course')}
        </Button>
      }
    >
      {L(
        'Vous ne suivez pas encore de formation. Choisissez-en une pour commencer.',
        'You are not taking a course yet. Pick one to get started.',
      )}
    </EmptyState>
  );
  return (
    <div className="wrap grid gap-8 py-10 lg:grid-cols-[250px_1fr]">
      <aside className="min-w-0">
        <div className="card p-4 lg:sticky lg:top-24">
          <div className="flex items-center gap-3 p-2 lg:mb-3">
            <Avatar src={user.avatar} name={`${user.first_name} ${user.last_name}`} className="size-12" />
            <p className="min-w-0 truncate font-display font-semibold">
              {user.first_name} {user.last_name}
            </p>
          </div>
          <nav aria-label={L('Mon espace', 'My space')} className="flex gap-1 overflow-x-auto lg:grid">
            {tabs.map(([e, Icon, n]) => (
              <NavLink
                key={e}
                end
                to={`/dashboard${e && '/' + e}`}
                className={({ isActive }) =>
                  cx(
                    'flex min-h-11 items-center gap-3 whitespace-nowrap rounded-xl px-4 text-sm font-semibold',
                    isActive ? 'grad' : 'text-muted hover:bg-soft hover:text-fg',
                  )
                }
              >
                <Icon size={18} />
                {n}
              </NavLink>
            ))}
          </nav>
        </div>
      </aside>
      <div className="min-w-0">
        {tab === '' && (
          <>
            <h1 className="text-3xl sm:text-4xl">
              {L('Bienvenue', 'Welcome')}
              {', '}
              <span className="text-accent">{user.first_name}</span>
              {' !'}
            </h1>
            <p className="mb-8 mt-2 text-muted">
              {L('Votre espace d’apprentissage.', 'Your learning space.')}
            </p>
            {currentCourse ? (
              <>
                <section className="card on relative p-7 sm:p-9">
                  <p className="text-white/85">{L('Formation', 'Course')}</p>
                  <h2 className="mt-1 text-2xl sm:text-3xl">{T(currentCourse.title)}</h2>
                  <p className="mb-2 mt-7 font-semibold">
                    {L('Progression', 'Progress')}
                    {' : '}
                    {percentOf(currentCourse)}
                    {' %'}
                  </p>
                  <div className={'max-w-xl [&>div]:bg-white/25 [&>div>div]:from-white [&>div>div]:to-white'}>
                    <ProgressBar value={percentOf(currentCourse)} label={L('Progression', 'Progress')} />
                  </div>
                  <Button to={`/learn/${currentCourse.slug}`} variant="white" arrow className="mt-7">
                    {L('Continuer mon apprentissage', 'Continue learning')}
                  </Button>
                </section>
                <dl className="mt-5 grid gap-5 sm:grid-cols-3">
                  {[
                    [L('Formations suivies', 'Enrolled courses'), myCourses.length],
                    [L('Leçons terminées', 'Completed lessons'), progress.length],
                    [L('Leçons restantes', 'Remaining lessons'), Math.max(0, totalLessons - progress.length)],
                  ].map(([e, t]) => (
                    <div key={e} className="card flex flex-col-reverse p-6">
                      <dt className="text-muted">{e}</dt>
                      <dd className="font-display text-4xl font-semibold">{t}</dd>
                    </div>
                  ))}
                </dl>
                <h2 className="mb-5 mt-10 text-2xl">{L('À suivre', 'In progress')}</h2>
                <div className="grid gap-4">
                  {inProgress.length ? (
                    inProgress.map((e) => <CourseRow key={e.id} c={e} />)
                  ) : (
                    <p className="text-muted">
                      {L('Vous avez terminé toutes vos formations.', 'You have completed all your courses.')}
                    </p>
                  )}
                </div>
              </>
            ) : (
              noCourse
            )}
          </>
        )}
        {tab === 'courses' && (
          <>
            <h1 className="mb-7 text-3xl">{L('Mes formations', 'My courses')}</h1>
            {myCourses.length ? (
              <>
                <h2 className="mb-4 text-xl">
                  {L('En cours', 'In progress')}
                  {' ('}
                  {inProgress.length})
                </h2>
                <div className="grid gap-4">
                  {inProgress.map((e) => (
                    <CourseRow key={e.id} c={e} />
                  ))}
                </div>
                <h2 className="mb-4 mt-9 text-xl">
                  {L('Terminées', 'Completed')}
                  {' ('}
                  {completed.length})
                </h2>
                <div className="grid gap-4">
                  {completed.map((e) => (
                    <CourseRow key={e.id} c={e} />
                  ))}
                </div>
                <Button to="/courses" variant="outline" arrow className="mt-8">
                  {L('Ajouter une formation', 'Add a course')}
                </Button>
              </>
            ) : (
              noCourse
            )}
          </>
        )}
        {tab === 'resources' && (
          <>
            <h1 className="mb-7 text-3xl">{L('Ressources pédagogiques', 'Learning resources')}</h1>
            <MyResources ids={myCourses.map((e) => e.id)} />
          </>
        )}
        {tab === 'certificates' && (
          <>
            <h1 className="mb-7 text-3xl">{L('Certificats', 'Certificates')}</h1>
            {site.certificates_enabled ? (
              completed.length ? (
                <div className="grid gap-4">
                  {completed.map((e) => (
                    <div key={e.id} className="card flex items-center gap-5 p-6">
                      <IconCircle icon={Award} className="size-14" />
                      <div>
                        <h2 className="text-lg font-medium">{T(e.title)}</h2>
                        <p className="text-muted">
                          {L(
                            'Formation terminée. Votre formatrice vous transmettra votre certificat.',
                            'Course completed. Your instructor will send you your certificate.',
                          )}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <EmptyState>
                  {L(
                    'Terminez une formation pour être éligible à un certificat.',
                    'Complete a course to become eligible for a certificate.',
                  )}
                </EmptyState>
              )
            ) : (
              <EmptyState action={<IconCircle icon={Award} className="size-16" />}>
                {L(
                  'Les certificats ne sont pas encore actifs. Vos formations terminées sont enregistrées et apparaîtront ici lors de l’ouverture.',
                  'Certificates are not active yet. Your completed courses are saved and will appear here once they open.',
                )}
              </EmptyState>
            )}
          </>
        )}
        {tab === 'profile' && (
          <>
            <h1 className="mb-7 text-3xl">{L('Mes informations', 'My information')}</h1>
            <MyProfile key={user.id} />
          </>
        )}
      </div>
    </div>
  );
}
