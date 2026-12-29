import { Link, useParams } from 'react-router-dom';
import { useLang } from '../context/LangContext';
import { useContent } from '../context/ContentContext';
import { Page } from '../components/layout';
import { DemoBadge, Media, Pill, RichText } from '../components/ui';
import { BLOG_CATEGORIES, DateTag } from '../components/cards';
import { NotFound } from './NotFound';

export function Post() {
  const { slug } = useParams();
  const { L, T } = useLang();
  const { posts, site } = useContent();
  const post = posts.find((post2) => post2.slug === slug);
  return post ? (
    <Page>
      <article className="mx-auto max-w-3xl">
        <Link to="/blog" className="text-muted hover:text-accent">
          {'← '}
          {L('Tous les articles', 'All articles')}
        </Link>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Pill>{T(BLOG_CATEGORIES[post.category]) || post.category}</Pill>
          <DateTag date={post.published_at} />
          {post.is_demo && <DemoBadge />}
        </div>
        <h1 className="mt-5 text-3xl sm:text-5xl">{T(post.title)}</h1>
        <p className="mt-4 text-lg text-muted">{T(post.excerpt)}</p>
        <Media src={post.image} alt="" className="my-9 aspect-[1.7] w-full rounded-[28px] object-cover" />
        <div className="text-[1.06rem]">
          <RichText>{T(post.body)}</RichText>
        </div>
        <p className="mt-10 border-t border-line pt-6 text-muted">
          {L('Par', 'By')} {site.profile.name}
        </p>
      </article>
    </Page>
  ) : (
    <NotFound />
  );
}
