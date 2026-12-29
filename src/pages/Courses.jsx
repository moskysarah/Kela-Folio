import { useSearchParams } from 'react-router-dom';
import { useLang } from '../context/LangContext';
import { useContent } from '../context/ContentContext';
import { cx, normalize } from '../lib/utils';
import { Page } from '../components/layout';
import { Button, EmptyState, Heading } from '../components/ui';
import { SearchBar } from '../components/home';
import { CourseCard } from '../components/cards';

export function Courses() {
  const { L, T } = useLang();
  const { courses, categories } = useContent();
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') ?? '';
  const categorySlug = searchParams.get('cat') ?? '';
  const visibleCourses = courses.filter(
    (course) =>
      course.published &&
      (!categorySlug ||
        categories.find((category) => category.slug === categorySlug)?.id === course.category_id) &&
      (!query ||
        normalize(query)
          .split(/\s+/)
          .every((t) =>
            normalize(
              [
                course.title,
                course.summary,
                course.description,
                categories.find((category) => category.id === course.category_id).title,
              ]
                .map((e) => e.fr + ' ' + e.en)
                .join(' '),
            ).includes(t),
          )),
  );
  const filterButton = (e, t) => (
    <button
      key={e}
      type="button"
      aria-pressed={categorySlug === e}
      onClick={() =>
        setSearchParams((t) => {
          const n = new URLSearchParams(t);
          e ? n.set('cat', e) : n.delete('cat');
          return n;
        })
      }
      className={cx(
        'min-h-11 rounded-full border px-5 text-sm font-semibold',
        categorySlug === e ? 'grad border-transparent' : 'border-line hover:border-accent',
      )}
    >
      {t}
    </button>
  );
  return (
    <Page>
      <div className="grid items-end gap-6 lg:grid-cols-2">
        <Heading
          as="h1"
          pill={L('Catalogue', 'Catalogue')}
          a={L('Toutes les', 'All')}
          hl={L('formations', 'courses')}
        />
        <SearchBar
          key={query}
          initial={query}
          to="/courses"
          placeholder={L('Rechercher une formation…', 'Search course…')}
        />
      </div>
      <div className="mt-8 flex flex-wrap gap-2">
        {filterButton('', L('Toutes', 'All'))}
        {categories.map((category) => filterButton(category.slug, T(category.title)))}
      </div>
      <p className="mt-6 text-sm text-muted" aria-live="polite">
        {visibleCourses.length}{' '}
        {L(
          visibleCourses.length > 1 ? 'formations gratuites' : 'formation gratuite',
          visibleCourses.length > 1 ? 'free courses' : 'free course',
        )}
      </p>
      <div className="mt-4 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visibleCourses.map((visibleCourse) => (
          <CourseCard key={visibleCourse.id} course={visibleCourse} />
        ))}
      </div>
      {!visibleCourses.length && (
        <EmptyState
          action={
            <Button onClick={() => setSearchParams({})}>
              {L('Voir toutes les formations', 'Show all courses')}
            </Button>
          }
        >
          {L(
            'Aucune formation ne correspond. Essayez un autre mot ou une autre catégorie.',
            'No course matches. Try another word or category.',
          )}
        </EmptyState>
      )}
    </Page>
  );
}
