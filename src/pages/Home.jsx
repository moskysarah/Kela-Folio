import { ArrowUpRight, MousePointerClick, Route, Trophy, UserPlus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLang } from '../context/LangContext';
import { useContent } from '../context/ContentContext';
import {
  AboutSection,
  CallToAction,
  FaqSection,
  Hero,
  Method,
  SearchBar,
  Slogans,
  Testimonials,
} from '../components/home';
import { Button, Heading, Reveal } from '../components/ui';
import { CategoryCard, CourseCard, PostCard, PostCardLarge } from '../components/cards';
import { cx } from '../lib/utils';

export function Home() {
  const { L } = useLang();
  const { courses, categories, posts } = useContent();
  const featured = courses.filter((course) => course.featured && course.published).slice(0, 6);
  const visiblePosts = posts.filter((post) => post.published);
  const steps = [
    [
      UserPlus,
      L('Inscription gratuite', 'Sign Up for Free'),
      L(
        'Créez votre compte en quelques secondes, sans frais.',
        'Create your account in seconds, at no cost.',
      ),
      '/signup',
    ],
    [
      MousePointerClick,
      L('Choisissez votre formation', 'Pick Your Course'),
      L(
        'Parcourez les catégories et trouvez le cours adapté à vos objectifs.',
        'Browse the categories and find the course that fits your goals.',
      ),
      '/courses',
    ],
    [
      Route,
      L('Apprenez à votre rythme', 'Learn at Your Own Pace'),
      L(
        'Retrouvez vos leçons et votre progression à tout moment.',
        'Find your lessons and progress at any time.',
      ),
      '/dashboard',
    ],
    [
      Trophy,
      L('Obtenez votre certificat', 'Earn Your Certificate'),
      L(
        'Un espace est prévu dans votre compte. Activation à venir.',
        'A space is ready in your account. Coming later.',
      ),
      '/dashboard/certificates',
    ],
  ];
  return (
    <div className="grid gap-24 lg:gap-32">
      <Hero />
      <AboutSection />
      <section className="wrap" id="courses">
        <div className="grid items-end gap-7 lg:grid-cols-[1fr_1fr]">
          <Heading
            pill={L('Mes formations', 'My courses')}
            a={L('Découvrez mes meilleures', 'Explore Our Best')}
            hl={L('formations', 'Courses')}
          />
          <SearchBar to="/courses" placeholder={L('Rechercher une formation…', 'Search course…')} />
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((e, index) => (
            <Reveal key={e.id} delay={(index % 3) * 80}>
              <CourseCard course={e} on={index === 1} />
            </Reveal>
          ))}
        </div>
        <Button to="/courses" variant="outline" arrow className="mt-9">
          {L('Toutes les formations', 'Browse All Courses')}
        </Button>
      </section>
      <section className="wrap">
        <Heading
          center
          pill={L('Comment ça marche', 'How it works')}
          a={L('Des', 'Easy')}
          hl={L('cours simples', 'Courses')}
          b={L('pour mieux apprendre', 'to Smarter Learning')}
        />
        <ol className="relative mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <li
            aria-hidden
            className="absolute left-[12.500%] right-[12.500%] top-[56px] hidden border-t border-line lg:block"
          />
          {steps.map(([Icon, t, n, r], index) => (
            <li key={r}>
              <Reveal delay={index * 80}>
                <Link to={r} className="group block text-center">
                  <span
                    className={cx(
                      'relative mx-auto grid size-[112px] place-items-center rounded-full border-[3px] text-fg transition group-hover:border-accent',
                      index ? 'border-line bg-card' : 'grad border-brand !text-white',
                    )}
                  >
                    <Icon size={42} strokeWidth={1.2} />
                    <span className="absolute -right-2 -top-1 grid size-10 place-items-center rounded-full border-[3px] border-line bg-card font-display text-sm font-semibold text-fg">
                      0{index + 1}
                    </span>
                  </span>
                  <h3 className="mt-6 text-xl font-medium group-hover:text-accent">{t}</h3>
                  <p className="mx-auto mt-3 max-w-[235px] text-[.93rem] leading-relaxed text-muted">{n}</p>
                </Link>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>
      <section className="wrap" id="categories">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div className="max-w-lg">
            <Heading
              pill={L('Catégories', 'Categories')}
              a={L('Choisissez votre formation par', 'Choose Your Favourite Course from Top')}
              hl={L('catégorie', 'Categories')}
            />
          </div>
          <div className="max-w-xs">
            <p className="mb-6 text-muted">
              {L(
                'Cinq domaines utiles et recherchés pour développer vos compétences.',
                'Five useful, in-demand fields to build your skills.',
              )}
            </p>
            <Button to="/courses" arrow>
              {L('Tout parcourir', 'Browse All Categories')}
            </Button>
          </div>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => (
            <Reveal key={category.id} delay={(index % 3) * 80}>
              <CategoryCard
                cat={category}
                n={index + 1}
                on={index === 1}
                to={`/categories/${category.slug}`}
                label={L('Explorer', 'Explore Course')}
              />
            </Reveal>
          ))}
          {categories.length % 3 != 0 && (
            <Reveal delay={160}>
              <CategoryCard
                cat={{
                  title: {
                    fr: 'Toutes les formations',
                    en: 'All Courses',
                  },
                  description: {
                    fr: 'Le catalogue complet, avec recherche.',
                    en: 'The full catalogue, with search.',
                  },
                  icon: 'book',
                }}
                n={categories.length + 1}
                to="/courses"
                label={L('Voir tout', 'Show all')}
              />
            </Reveal>
          )}
        </div>
      </section>
      <Slogans />
      <Testimonials />
      <Method />
      <FaqSection />
      {visiblePosts.length > 0 && (
        <section className="wrap">
          <Heading
            center
            pill={L('Blog et articles', 'Blog & article')}
            a={L('Découvrez mes derniers', 'Explore Our Latest')}
            hl={L('articles', 'Blogs & Articles')}
          />
          <p className="mt-5 text-center text-muted">
            {L(
              'Des idées, des guides pratiques et de la motivation pour avancer.',
              'Ideas, practical guides and motivation to keep moving.',
            )}
          </p>
          <SearchBar
            to="/blog"
            placeholder={L('Rechercher un article…', 'Search articles…')}
            className="mx-auto mt-7 max-w-xl"
          />
          <div className="mt-9 grid gap-5 lg:grid-cols-[1.08fr_1fr]">
            <PostCardLarge p={visiblePosts[0]} />
            <div className="grid gap-5">
              {visiblePosts.slice(1, 4).map((visiblePost) => (
                <PostCard key={visiblePost.id} p={visiblePost} />
              ))}
            </div>
          </div>
          <div className="mt-9 text-center">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 font-display font-medium hover:text-accent"
            >
              {L('Tous les articles', 'All articles')}
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </section>
      )}
      <CallToAction />
    </div>
  );
}
