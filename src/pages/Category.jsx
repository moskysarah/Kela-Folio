import { Link, useParams } from 'react-router-dom';
import { useLang } from '../context/LangContext';
import { useContent } from '../context/ContentContext';
import { NotFound } from './NotFound';
import { Page } from '../components/layout';
import { Button, EmptyState, IconCircle } from '../components/ui';
import { categoryIcon } from '../components/icons';
import { CourseCard } from '../components/cards';

export function Category() {
  const { slug } = useParams();
  const { L, T } = useLang();
  const { courses, categories } = useContent();
  const category = categories.find((category2) => category2.slug === slug);
  if (!category) {
    return <NotFound />;
  }
  const visibleCourses = courses.filter((course) => course.category_id === category.id && course.published);
  return (
    <Page>
      <Link to="/courses" className="text-muted hover:text-accent">
        {'← '}
        {L('Toutes les formations', 'All courses')}
      </Link>
      <div className="card on relative mt-6 overflow-hidden p-8 sm:p-12">
        <IconCircle icon={categoryIcon(category.icon)} size={44} className="size-24" />
        <h1 className="mt-6 text-4xl sm:text-5xl">{T(category.title)}</h1>
        <p className="mt-3 max-w-xl text-lg text-white/90">{T(category.description)}</p>
      </div>
      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visibleCourses.map((visibleCourse) => (
          <CourseCard key={visibleCourse.id} course={visibleCourse} />
        ))}
      </div>
      {!visibleCourses.length && (
        <EmptyState
          action={<Button to="/courses">{L('Voir les autres formations', 'See other courses')}</Button>}
        >
          {L(
            'La première formation de cette catégorie arrive bientôt.',
            'The first course in this category is coming soon.',
          )}
        </EmptyState>
      )}
    </Page>
  );
}
