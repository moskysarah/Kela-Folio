import { Check, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { useLang } from '../context/LangContext';
import { Button, ProgressBar, RichText, useMediaUrl } from '../components/ui';
import { courseProgress, cx, orderedLessons, safeUrl } from '../lib/utils';
import { useContent } from '../context/ContentContext';
import { useAuth } from '../context/AuthContext';
import { useUi } from '../context/UiContext';
import { api } from '../lib/api';
import { NotFound } from './NotFound';
import { VideoPlayer } from '../components/video';
import { errorMessage } from '../lib/errors';

export function ResourceLink({ r: resource }) {
  const { T } = useLang();
  const url = useMediaUrl(resource.url);
  const href = resource.url.startsWith('storage:') ? url : safeUrl(resource.url);
  return href ? (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="card flex min-h-16 items-center gap-4 !rounded-2xl px-5 py-3 hover:border-accent"
    >
      <span className="rounded-full bg-soft px-3 py-1 text-xs font-bold uppercase text-accent">
        {resource.kind}
      </span>
      <span className="font-semibold">{T(resource.title)}</span>
      <ExternalLink size={17} className="ml-auto shrink-0 text-muted" />
    </a>
  ) : null;
}

export function Learn() {
  const { slug, lessonId } = useParams();
  const { L, T } = useLang();
  const { courses, modules, lessons } = useContent();
  const { enrollments, progress, setDone, visit } = useAuth();
  const { toast } = useUi();
  const navigate = useNavigate();
  const [content, setContent] = useState(null);
  const [resources, setResources] = useState([]);
  const [saving, setSaving] = useState(false);
  const course = courses.find((course2) => course2.slug === slug);
  const enrollment = enrollments.find((enrollment2) => enrollment2.course_id === course?.id);
  const courseLessons = course ? orderedLessons(course.id, modules, lessons) : [];
  const doneIds = new Set(progress.map((item) => item.lesson_id));
  const current = courseLessons.find((e) => e.id === lessonId);
  const ready = !!enrollment && !!current;
  useEffect(() => {
    if (!ready || !course || !current) {
      return;
    }
    let e = true;
    setContent(null);
    window.scrollTo(0, 0);
    visit(course.id, current.id);
    api
      .list('lesson_contents', {
        id: current.id,
      })
      .then(
        (t) =>
          e &&
          setContent(
            t[0] ?? {
              id: current.id,
              course_id: course.id,
              video_url: '',
              body: {
                fr: '',
                en: '',
              },
            },
          ),
      )
      .catch(() => e && setContent('error'));
    return () => {
      e = false;
    };
  }, [current?.id, ready]);
  useEffect(() => {
    enrollment &&
      api
        .list('resources', {
          course_id: enrollment.course_id,
        })
        .then(setResources)
        .catch(() => {});
  }, [enrollment?.course_id]);
  if (!course) {
    return <NotFound />;
  }
  if (!enrollment) {
    return <Navigate to={`/courses/${course.slug}`} replace />;
  }
  if (!courseLessons.length) {
    return (
      <div className="wrap py-24 text-center text-muted">
        {L('Les leçons seront bientôt publiées.', 'Lessons will be published soon.')}
      </div>
    );
  }
  if (!current) {
    const e = courseLessons.find((e) => e.id === enrollment.last_lesson_id && !doneIds.has(e.id));
    return (
      <Navigate
        to={`/learn/${course.slug}/${(e ?? courseLessons.find((e) => !doneIds.has(e.id)) ?? courseLessons[0]).id}`}
        replace
      />
    );
  }
  const index = courseLessons.indexOf(current);
  const done = doneIds.has(current.id);
  const percent = courseProgress(course.id, lessons, progress);
  const goTo = (e) => navigate(`/learn/${course.slug}/${courseLessons[e].id}`);
  return (
    <div className="wrap grid gap-8 py-10 lg:grid-cols-[1fr_360px]">
      <div className="min-w-0">
        <Link to="/dashboard" className="text-muted hover:text-accent">
          {'← '}
          {L('Mon espace', 'My space')}
        </Link>
        <p className="mt-5 font-semibold text-accent">{T(course.title)}</p>
        <h1 className="mb-6 mt-1 text-3xl sm:text-4xl">{T(current.title)}</h1>
        {content === 'error' ? (
          <p role="alert" className="card p-6">
            {L(
              'La leçon n’a pas pu être chargée. Actualisez la page.',
              'The lesson could not be loaded. Refresh the page.',
            )}
          </p>
        ) : (
          <>
            <VideoPlayer video={content?.video_url ?? ''} title={T(current.title)} />
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button variant="outline" small disabled={!index} onClick={() => goTo(index - 1)}>
                <ChevronLeft size={16} />
                {L('Précédente', 'Previous')}
              </Button>
              <Button
                small
                variant={done ? 'outline' : 'primary'}
                busy={saving}
                onClick={async () => {
                  setSaving(true);
                  try {
                    await setDone(course.id, current.id, !done);
                    done ||
                      (courseLessons[index + 1] && goTo(index + 1),
                      toast(
                        courseLessons.length ===
                          progress.filter((item) => item.course_id === course.id).length + 1
                          ? L('Bravo, formation terminée !', 'Well done, course completed!')
                          : L('Leçon terminée.', 'Lesson completed.'),
                      ));
                  } catch (error) {
                    toast(T(errorMessage(error)), true);
                  }
                  setSaving(false);
                }}
              >
                <Check size={16} />
                {done
                  ? L('Terminée, annuler', 'Completed, undo')
                  : L('Marquer comme terminée', 'Mark as complete')}
              </Button>
              <Button
                variant="outline"
                small
                disabled={index === courseLessons.length - 1}
                onClick={() => goTo(index + 1)}
              >
                {L('Suivante', 'Next')}
                <ChevronRight size={16} />
              </Button>
            </div>
            {content && T(content.body) && (
              <div className="mt-9">
                <RichText>{T(content.body)}</RichText>
              </div>
            )}
          </>
        )}
        {resources.length > 0 && (
          <section className="mt-12">
            <h2 className="mb-5 text-2xl">{L('Ressources de la formation', 'Course resources')}</h2>
            <div className="grid gap-3">
              {resources.map((resource) => (
                <ResourceLink key={resource.id} r={resource} />
              ))}
            </div>
          </section>
        )}
      </div>
      <aside className="card h-fit p-5 lg:sticky lg:top-24 lg:max-h-[calc(100dvh-120px)] lg:overflow-y-auto">
        <div className="mb-2 flex justify-between font-semibold">
          <span>{L('Progression', 'Progress')}</span>
          <span>
            {percent}
            {' %'}
          </span>
        </div>
        <ProgressBar value={percent} label={L('Progression', 'Progress')} />
        <nav aria-label={L('Leçons', 'Lessons')} className="mt-6 grid gap-6">
          {modules
            .filter((module) => module.course_id === course.id)
            .map((module) => {
              const t = courseLessons.filter((t) => t.module_id === module.id);
              return (
                <div key={module.id}>
                  <h2 className="mb-2 flex justify-between gap-3 text-base font-semibold">
                    <span>{T(module.title)}</span>
                    <span className="text-sm font-normal text-muted">
                      {t.filter((e) => doneIds.has(e.id)).length}/{t.length}
                    </span>
                  </h2>
                  <ul className="grid gap-1">
                    {t.map((e) => (
                      <li key={e.id}>
                        <Link
                          to={`/learn/${course.slug}/${e.id}`}
                          aria-current={e.id === current.id ? 'page' : undefined}
                          className={cx(
                            'flex min-h-11 items-center gap-3 rounded-xl px-3 py-2 text-sm',
                            e.id === current.id ? 'grad' : 'hover:bg-soft',
                          )}
                        >
                          <span
                            className={cx(
                              'grid size-5 shrink-0 place-items-center rounded-full border',
                              doneIds.has(e.id)
                                ? 'border-transparent bg-brand-light text-white'
                                : 'border-current opacity-60',
                            )}
                          >
                            {doneIds.has(e.id) && <Check size={12} aria-label={L('Terminée', 'Completed')} />}
                          </span>
                          {T(e.title)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
        </nav>
      </aside>
    </div>
  );
}
