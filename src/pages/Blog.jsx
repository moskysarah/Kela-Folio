import { useSearchParams } from 'react-router-dom';
import { useLang } from '../context/LangContext';
import { useContent } from '../context/ContentContext';
import { cx, normalize } from '../lib/utils';
import { BLOG_CATEGORIES, PostCard } from '../components/cards';
import { Page } from '../components/layout';
import { Button, EmptyState, Heading } from '../components/ui';
import { SearchBar } from '../components/home';

export function Blog() {
  const { L, T } = useLang();
  const { posts } = useContent();
  const [searchParams, setSearchParams] = useSearchParams();
  const a = searchParams.get('q') ?? '';
  const category = searchParams.get('cat') ?? '';
  const visiblePosts = posts.filter((post) => post.published);
  const visibleVisiblePosts = visiblePosts.filter(
    (visiblePost) =>
      (!category || visiblePost.category === category) &&
      (!a ||
        normalize(a)
          .split(/\s+/)
          .every((t) =>
            normalize(
              [visiblePost.title, visiblePost.excerpt, visiblePost.body]
                .map((e) => e.fr + ' ' + e.en)
                .join(' '),
            ).includes(t),
          )),
  );
  const usedCategories = Object.keys(BLOG_CATEGORIES).filter((e) =>
    visiblePosts.some((visiblePost) => visiblePost.category === e),
  );
  return (
    <Page>
      <Heading
        as="h1"
        center
        pill="Blog"
        a={L('Articles et', 'Articles and')}
        hl={L('conseils pratiques', 'practical advice')}
      />
      <SearchBar
        key={a}
        initial={a}
        to="/blog"
        placeholder={L('Rechercher un article…', 'Search articles…')}
        className="mx-auto mt-7 max-w-xl"
      />
      <div className="mt-6 flex flex-wrap justify-center gap-2">
        {['', ...usedCategories].map((n) => (
          <button
            key={n}
            type="button"
            aria-pressed={category === n}
            onClick={() =>
              setSearchParams(
                n
                  ? {
                      cat: n,
                    }
                  : {},
              )
            }
            className={cx(
              'min-h-11 rounded-full border px-5 text-sm font-semibold',
              category === n ? 'grad border-transparent' : 'border-line hover:border-accent',
            )}
          >
            {n ? T(BLOG_CATEGORIES[n]) : L('Tous', 'All')}
          </button>
        ))}
      </div>
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {visibleVisiblePosts.map((visibleVisiblePost) => (
          <PostCard key={visibleVisiblePost.id} p={visibleVisiblePost} />
        ))}
      </div>
      {!visibleVisiblePosts.length && (
        <EmptyState
          action={
            <Button onClick={() => setSearchParams({})}>
              {L('Voir tous les articles', 'Show all articles')}
            </Button>
          }
        >
          {L('Aucun article ne correspond à cette recherche.', 'No article matches this search.')}
        </EmptyState>
      )}
    </Page>
  );
}
