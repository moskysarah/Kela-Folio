import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { BookOpen, CirclePlay, Clock, Lock, Signal } from 'lucide-react';
import { useLang } from '../context/LangContext';
import { useLevelLabel } from '../components/cards';
import { useContent } from '../context/ContentContext';
import { useAuth } from '../context/AuthContext';
import { useUi } from '../context/UiContext';
import { errorMessage } from '../lib/errors';
import { NotFound } from './NotFound';
import { courseProgress, formatDuration, orderedLessons } from '../lib/utils';
import { Page } from '../components/layout';
import { VideoPlayer } from '../components/video';
import { Button, DemoBadge, Pill, ProgressBar, RichText } from '../components/ui';
import { Modal } from '../components/Modal';

export function Course() {
  const { slug } = useParams();
  const { L, T } = useLang();
  const levelLabel = useLevelLabel();
  const { courses, categories, modules, lessons } = useContent();
  const { user, enrollments, progress, enroll } = useAuth();
  const { toast } = useUi();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [joinOpen, setJoinOpen] = useState(false);
  const [joining, setJoining] = useState(false);
  const ref = useRef(false);
  const course = courses.find((course2) => course2.slug === slug);
  const enrolled = enrollments.some((enrollment) => enrollment.course_id === course?.id);
  const join = async () => {
    if (course) {
      if (!user) {
        return setJoinOpen(true);
      }
      setJoining(true);
      try {
        await enroll(course.id);
        enrolled || toast(L('Formation ajoutée à votre espace.', 'Course added to your space.'));
        navigate(`/learn/${course.slug}`);
      } catch (error) {
        toast(T(errorMessage(error)), true);
        setJoining(false);
      }
    }
  };
  useEffect(() => {
    searchParams.get('join') === '1' && user && course && !ref.current && ((ref.current = true), join());
  });
  if (!course) {
    return <NotFound />;
  }
  const category = categories.find((category2) => category2.id === course.category_id);
  const visibleModules = modules.filter((module) => module.course_id === course.id);
  const courseLessons = orderedLessons(course.id, modules, lessons);
  const next = encodeURIComponent(`/courses/${course.slug}?join=1`);
  const percent = courseProgress(course.id, lessons, progress);
  return (
    <Page>
      <Link
        to={category ? `/categories/${category.slug}` : '/courses'}
        className="text-muted hover:text-accent"
      >
        {'← '}
        {category ? T(category.title) : L('Formations', 'Courses')}
      </Link>
      <div className="mt-6 grid gap-10 lg:grid-cols-[1.3fr_.7fr]">
        <div>
          <VideoPlayer video={course.trailer_url} image={course.thumbnail} title={T(course.title)} />
          <div className="mt-7 flex flex-wrap items-center gap-3">
            {category && <Pill>{T(category.title)}</Pill>}
            {course.is_demo && <DemoBadge />}
          </div>
          <h1 className="mt-4 text-3xl sm:text-5xl">{T(course.title)}</h1>
          <div className="mt-5 text-lg">
            <RichText>{T(course.description)}</RichText>
          </div>
          <h2 className="mt-12 text-2xl">{L('Programme de la formation', 'Course syllabus')}</h2>
          <div className="mt-6 grid gap-4">
            {visibleModules.map((visibleModule, index) => (
              <section key={visibleModule.id} className="card p-6">
                <h3 className="text-xl font-medium">
                  <span className="mr-3 text-accent">{index + 1}.</span>
                  {T(visibleModule.title)}
                </h3>
                <ul className="mt-4 divide-y divide-line">
                  {courseLessons
                    .filter((courseLesson) => courseLesson.module_id === visibleModule.id)
                    .map((courseLesson) => (
                      <li key={courseLesson.id}>
                        {enrolled ? (
                          <Link
                            to={`/learn/${course.slug}/${courseLesson.id}`}
                            className="flex min-h-12 items-center gap-3 py-2 hover:text-accent"
                          >
                            <CirclePlay size={18} className="shrink-0 text-accent" />
                            {T(courseLesson.title)}
                            <span className="ml-auto text-sm text-muted">
                              {formatDuration(courseLesson.duration_min)}
                            </span>
                          </Link>
                        ) : (
                          <span className="flex min-h-12 items-center gap-3 py-2 text-muted">
                            <Lock
                              size={16}
                              className="shrink-0"
                              aria-label={L('Réservé aux inscrits', 'Enrolled learners only')}
                            />
                            {T(courseLesson.title)}
                            <span className="ml-auto text-sm">
                              {formatDuration(courseLesson.duration_min)}
                            </span>
                          </span>
                        )}
                      </li>
                    ))}
                </ul>
              </section>
            ))}
            {!visibleModules.length && (
              <p className="text-muted">
                {L('Le programme sera publié prochainement.', 'The syllabus will be published soon.')}
              </p>
            )}
          </div>
        </div>
        <aside>
          <div className="card p-7 lg:sticky lg:top-24">
            <p className="font-display text-xl font-medium">
              {enrolled ? L('Votre progression', 'Your progress') : L('Accès gratuit', 'Free access')}
            </p>
            {enrolled ? (
              <div className="my-6">
                <ProgressBar value={percent} label={L('Progression', 'Progress')} />
                <p className="mt-2 text-sm text-muted">
                  {percent}
                  {' %'}
                </p>
              </div>
            ) : (
              <p className="my-4 text-muted">
                {L(
                  'Créez un compte pour accéder aux vidéos, aux ressources et au suivi de progression.',
                  'Create an account to access videos, resources and progress tracking.',
                )}
              </p>
            )}
            <Button onClick={join} busy={joining} arrow className="w-full">
              {enrolled ? L('Continuer', 'Continue') : L('Rejoindre la formation', 'Join Course')}
            </Button>
            <ul className="mt-7 grid gap-4 border-t border-line pt-6 text-muted">
              <li className="flex gap-3">
                <BookOpen size={19} className="text-accent" />
                {visibleModules.length}
                {' modules · '}
                {courseLessons.length} {L('leçons', 'lessons')}
              </li>
              {course.duration_min ? (
                <li className="flex gap-3">
                  <Clock size={19} className="text-accent" />
                  {formatDuration(course.duration_min)}
                </li>
              ) : null}
              <li className="flex gap-3">
                <Signal size={19} className="text-accent" />
                {levelLabel(course.level)}
              </li>
            </ul>
          </div>
        </aside>
      </div>
      <Modal
        open={joinOpen}
        onClose={() => setJoinOpen(false)}
        title={L('Rejoindre cette formation', 'Join this course')}
      >
        <p className="leading-relaxed text-muted">
          {L(
            'Créez un compte gratuit ou connectez-vous. Vous reviendrez directement à cette formation.',
            'Create a free account or log in. You will come straight back to this course.',
          )}
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Button to={`/signup?next=${next}`}>{L('Créer un compte', 'Create an account')}</Button>
          <Button to={`/login?next=${next}`} variant="outline">
            {L('Se connecter', 'Log in')}
          </Button>
        </div>
      </Modal>
    </Page>
  );
}
