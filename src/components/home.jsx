import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowUpRight,
  BadgeCheck,
  CircleCheck,
  CodeXml,
  GraduationCap,
  Play,
  Quote,
  Route,
  Search,
  Video,
} from 'lucide-react';
import { useLang } from '../context/LangContext';
import { cx } from '../lib/utils';
import { Avatar, Button, DemoBadge, Heading, IconCircle, Media, Pill, Reveal, Stars } from './ui';
import { useContent } from '../context/ContentContext';
import { categoryIcon } from './icons';
import { WORLD_MAP_PATH } from './worldMap';
import { FaqList } from './cards';

export function SearchBar({ to, placeholder, initial = '', className }) {
  const navigate = useNavigate();
  const { L } = useLang();
  const [query, setQuery] = useState(initial);
  return (
    <form
      role="search"
      onSubmit={(event) => {
        event.preventDefault();
        navigate(query.trim() ? `${to}?q=${encodeURIComponent(query.trim())}` : to);
      }}
      className={cx('flex gap-2', className)}
    >
      <input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        aria-label={placeholder}
        placeholder={placeholder}
        className="input min-w-0 !rounded-full !px-6"
      />
      <Button type="submit">
        <span className="max-sm:sr-only">{L('Rechercher', 'Search')}</span>
        <Search size={16} />
      </Button>
    </form>
  );
}

export function Hero() {
  const { L, T } = useLang();
  const { site, categories } = useContent();
  return (
    <section className="relative -mt-[76px] pt-[76px]">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[var(--head)] to-transparent"
      />
      <svg
        aria-hidden
        viewBox="0 0 290 400"
        className="absolute left-[max(20px,calc(50%-600px))] top-[610px] hidden w-[300px] text-[#2a0f63] opacity-70 lg:block light:text-[#d8c9f8]"
      >
        <path
          className="draw"
          pathLength={1}
          d="M205 395C190 320 60 330 60 285s150 0 150-45S20 190 20 130c0-45 200 10 245-105"
          fill="none"
          stroke="currentColor"
          strokeWidth="17"
          strokeLinecap="round"
        />
        <path
          className="draw [animation-delay:1.900s] [animation-duration:.6s]"
          pathLength={1}
          d="M208 45 267 14l10 66"
          fill="none"
          stroke="currentColor"
          strokeWidth="14"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <div className="wrap relative grid items-end gap-8 pt-8 lg:grid-cols-[1.35fr_1fr]">
        <div className="pb-6 lg:self-center lg:pb-24">
          <Pill>{L('Portfolio et académie en ligne', 'Portfolio & online academy')}</Pill>
          <h1 className="mt-6 text-[2.1rem] leading-[1.15] sm:text-5xl lg:text-[3.35rem]">
            {T(site.hero.line1)}
            <br />
            <span className="text-accent">{T(site.hero.line2)}</span>
          </h1>
          <p className="mt-6 max-w-xl text-[1.05rem] leading-relaxed text-muted">{T(site.hero.subtitle)}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Button to="/courses" arrow>
              {L('Voir les formations', 'Explore Courses')}
            </Button>
            <Link
              to="/profile"
              className="group flex items-center gap-3 font-display font-medium hover:text-accent"
            >
              <span className="grad grid size-12 place-items-center rounded-full transition group-hover:scale-105">
                <Play size={17} />
              </span>
              {L('Découvrir mon profil', 'Discover My Profile')}
            </Link>
          </div>
        </div>
        <div className="relative mx-auto aspect-[732/832] w-full max-w-[460px]">
          <svg aria-hidden viewBox="0 0 732 832" className="ring-anim absolute inset-0 size-full">
            {[245, 205, 165, 125].map((e) => (
              <circle key={e} cx="358" cy="368" r={e} fill="none" stroke="#5a1fd0" strokeWidth="11" />
            ))}
          </svg>
          <Media
            src={site.hero.image}
            alt=""
            eager
            className="absolute inset-0 size-full object-contain object-bottom"
          />
          <IconCircle
            icon={CodeXml}
            size={38}
            className="float absolute left-[75%] top-[35.600%] aspect-square w-[25%]"
          />
          <IconCircle
            icon={Video}
            size={38}
            className="float absolute -left-[1.300%] top-[59%] aspect-square w-[25%] [animation-delay:-2.5s]"
          />
        </div>
      </div>
      <div className="wrap relative pt-10">
        <h2 className="text-center text-xl font-medium">
          {L('Cinq domaines pour progresser', 'Five fields to grow in')}
        </h2>
        <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 lg:justify-between">
          {categories.map((category) => {
            const Icon = categoryIcon(category.icon);
            return (
              <li key={category.id}>
                <Link
                  to={`/categories/${category.slug}`}
                  className="flex items-center gap-2.5 py-2 font-display text-lg font-semibold text-muted transition hover:text-accent"
                >
                  <Icon size={26} strokeWidth={1.6} />
                  {T(category.title).replace(/\u00ad/g, '')}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function AboutSection() {
  const { L, T } = useLang();
  const { site } = useContent();
  const points = [
    [
      GraduationCap,
      L('Mon parcours', 'My journey'),
      L(
        'Études, formation à Kadea Academy et évolution professionnelle.',
        'Studies, training at Kadea Academy and professional growth.',
      ),
    ],
    [
      Route,
      L('Mon expérience de formatrice', 'My teaching experience'),
      L(
        'Des contenus pensés pour comprendre, pratiquer puis réaliser.',
        'Content designed to help you understand, practise, then build.',
      ),
    ],
    [
      CodeXml,
      L('Mes compétences techniques', 'My technical skills'),
      L(
        'Cybersécurité, web, données, WordPress et Excel, avec des projets à l’appui.',
        'Cybersecurity, web, data, WordPress and Excel, backed by projects.',
      ),
    ],
  ];
  return (
    <section className="relative">
      <div
        aria-hidden
        className="absolute left-0 top-1/2 h-60 w-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side_at_0%_50%,#3a10a8,transparent)] light:opacity-25"
      />
      <div className="wrap relative grid items-center gap-12 lg:grid-cols-[.86fr_1fr] lg:gap-20">
        <Reveal className="relative">
          <Media
            src={site.profile.photo}
            alt={L('Portrait de la formatrice', 'Portrait of the instructor')}
            className="aspect-[387/343] w-full rounded-[28px] object-cover"
          />
          <div className="absolute -bottom-px -left-px flex min-h-[18.500%] min-w-[47%] items-end rounded-tr-[32px] bg-bg pr-3 pt-3">
            <p className="grad flex min-h-[58px] w-full items-center gap-2.5 rounded-full px-5 font-display text-sm font-medium">
              <BadgeCheck size={20} className="shrink-0 text-[#f3b95f]" />
              {L('Formations gratuites', 'Free courses')}
            </p>
          </div>
        </Reveal>
        <Reveal>
          <Heading
            pill={L('À propos', 'About me')}
            a={L('Bonjour, je suis', 'Hello, I am')}
            hl={site.profile.name}
          />
          <p className="mt-4 font-display text-lg">{T(site.profile.headline)}</p>
          <p className="mt-2 max-w-lg leading-relaxed text-muted">{T(site.profile.short)}</p>
          <ul className="mt-7 grid gap-6">
            {points.map(([e, t, n]) => (
              <li key={t} className="flex gap-5">
                <IconCircle icon={e} className="size-[62px]" />
                <div>
                  <h3 className="text-xl font-medium">{t}</h3>
                  <p className="mt-1 max-w-md text-[.93rem] leading-relaxed text-muted">{n}</p>
                </div>
              </li>
            ))}
          </ul>
          <Button to="/about" variant="outline" arrow className="mt-8">
            {L('Lire mon parcours', 'Read my story')}
          </Button>
        </Reveal>
      </div>
    </section>
  );
}

export function Slogans() {
  const { L } = useLang();
  const { site } = useContent();
  const ref = useRef([]);
  const [active, setActive] = useState(2);
  const lines = [
    [L('Choisissez ce que vous aimez.', 'Choose What You Love.'), 'lg:ml-[40%]'],
    [L('Apprenez à votre façon.', 'Learn How You Want.'), 'lg:ml-[22%]'],
    [L('Maîtrisez l’essentiel.', 'Master What You Need.'), 'lg:ml-[40%]'],
    [L('Tout devient possible.', 'Make It Possible.'), 'lg:ml-[25%]'],
  ];
  useEffect(() => {
    let e = 0;
    const handle = () => {
      cancelAnimationFrame(e);
      e = requestAnimationFrame(() => {
        const e = innerHeight / 2;
        const t = ref.current.map((t) => {
          const rect = t.getBoundingClientRect();
          return Math.abs(rect.top + rect.height / 2 - e);
        });
        setActive(t.indexOf(Math.min(...t)));
      });
    };
    handle();
    addEventListener('scroll', handle, {
      passive: true,
    });
    return () => {
      removeEventListener('scroll', handle);
      cancelAnimationFrame(e);
    };
  }, []);
  const images = ['demo:woman.webp', 'demo:team.webp', 'demo:woman.webp', site.profile.photo];
  return (
    <section className="wrap grid gap-16 py-8 lg:gap-28">
      {lines.map(([e, t], index) => (
        <div key={index} className="relative">
          <Media
            src={images[index]}
            alt=""
            className={cx(
              'absolute left-0 top-1/2 hidden aspect-[180/130] w-[200px] -translate-y-1/2 rounded-[22px] object-cover transition duration-500 lg:block',
              active === index ? 'opacity-100' : 'scale-90 opacity-0',
            )}
          />
          <p
            ref={(e) => {
              ref.current[index] = e;
            }}
            className={cx(
              'text-center font-display text-3xl font-semibold transition-colors duration-500 lg:text-left lg:text-[2.7rem]',
              t,
              active === index && 'text-accent',
            )}
          >
            {e}
          </p>
        </div>
      ))}
    </section>
  );
}

export function Testimonials() {
  const { L, T } = useLang();
  const { testimonials } = useContent();
  const visibleTestimonials = testimonials.filter((testimonial) => testimonial.published);
  if (!visibleTestimonials.length) {
    return null;
  }
  const Block = ({ t }) => (
    <figure className="card relative p-6 pb-7">
      <div className="flex items-center gap-3">
        {t.rating ? <Stars n={t.rating} /> : null}
        {t.is_demo && <DemoBadge />}
      </div>
      <blockquote className="mt-3 max-w-[92%] font-display leading-relaxed">
        {'« '}
        {T(t.quote)}
        {' »'}
      </blockquote>
      <figcaption className="mt-5 flex items-center gap-4 pr-24">
        <Avatar src={t.photo} name={t.name} className="size-12" />
        <span>
          <b className="block font-display text-lg font-medium">{t.name}</b>
          <span className="text-sm text-muted">{T(t.course)}</span>
        </span>
      </figcaption>
      <div className="notch notch-br !rounded-tl-[34px] !p-0 !pl-3 !pt-3">
        <IconCircle icon={Quote} className="size-[68px]" />
      </div>
    </figure>
  );
  return (
    <section className="wrap grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
      <Reveal className="relative">
        <Media
          src="demo:testimonials.webp"
          alt=""
          className="h-full min-h-[360px] w-full rounded-[28px] object-cover sm:min-h-[520px]"
        />
        <div className="absolute -left-px -top-px min-h-[30%] w-[max(47%,240px)] rounded-br-[32px] bg-bg pb-5 pr-4">
          <h2 className="text-[1.7rem] sm:text-4xl">
            {L('Ce que disent les', 'What Our Learners Are')}{' '}
            <span className="text-accent">{L('apprenants', 'Saying')}</span>
          </h2>
          <span aria-hidden className="grad mt-3 hidden size-12 place-items-center rounded-full sm:grid">
            <ArrowUpRight size={20} />
          </span>
        </div>
      </Reveal>
      <div
        className="rise-wrap relative h-[540px] lg:h-[640px] overflow-hidden [mask-image:linear-gradient(transparent,#000_14%,#000_86%,transparent)]"
        tabIndex={0}
        role="group"
        aria-label={L('Témoignages', 'Testimonials')}
      >
        <div className="rise">
          {[0, 1].map((e) => (
            <div key={e} aria-hidden={e === 1} className="grid gap-5 pb-5">
              {visibleTestimonials.map((visibleTestimonial) => (
                <Block key={visibleTestimonial.id} t={visibleTestimonial} />
              ))}
              {visibleTestimonials.length < 3 &&
                visibleTestimonials.map((visibleTestimonial) => (
                  <Block key={visibleTestimonial.id + 'b'} t={visibleTestimonial} />
                ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Method() {
  const { L } = useLang();
  const steps = [
    {
      tag: L('Étape 1', 'Step 1'),
      t: L('COMPRENDRE', 'UNDERSTAND'),
      s: L('Des notions claires, sans jargon', 'Clear ideas, no jargon'),
      k: [
        L('Apprentissage théorique', 'Theory lessons'),
        L('Vidéos pédagogiques', 'Teaching videos'),
        L('Leçons courtes', 'Short lessons'),
        L('Ressources à consulter', 'Reference resources'),
      ],
      to: '/courses',
      b: L('Voir les cours', 'See courses'),
    },
    {
      tag: L('Étape 2', 'Step 2'),
      t: L('PRATIQUER', 'PRACTISE'),
      s: L('On apprend en faisant', 'You learn by doing'),
      k: [
        L('Démonstrations pratiques', 'Practical demos'),
        L('Exercices guidés', 'Guided exercises'),
        L('Études de cas', 'Case studies'),
        L('À votre rythme', 'At your own pace'),
        L('Progression visible', 'Visible progress'),
      ],
      to: '/signup',
      b: L('Commencer', 'Start now'),
    },
    {
      tag: L('Étape 3', 'Step 3'),
      t: L('RÉALISER', 'BUILD'),
      s: L('Des compétences qui se montrent', 'Skills you can show'),
      k: [
        L('Projets pratiques', 'Hands-on projects'),
        L('Bonnes pratiques du métier', 'Professional practices'),
        L('Réalisations pour votre portfolio', 'Work for your portfolio'),
        L('Conseils de carrière', 'Career advice'),
      ],
      to: '/blog',
      b: L('Lire les conseils', 'Read advice'),
    },
  ];
  return (
    <section className="wrap">
      <Heading
        center
        pill={L('Ma méthode', 'My method')}
        a={L('Apprenez comme', 'Learn How')}
        hl={L('vous le voulez', 'You Want')}
      />
      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {steps.map((e, index) => (
          <Reveal key={e.t} delay={index * 90} className={cx(index === 1 && 'lg:-mt-6 lg:mb-6')}>
            <article className={cx('card relative flex h-full flex-col p-8', index === 1 && 'on')}>
              <div className="notch notch-tr !rounded-bl-[24px] !p-0 !pb-3 !pl-5">
                <span className="grad block rounded-full px-7 py-2.5 font-display text-sm">{e.tag}</span>
              </div>
              <h3 className="mt-6 text-2xl font-medium">{e.t}</h3>
              <p className={cx('mt-1.5', index === 1 ? 'text-white/90' : 'text-muted')}>{e.s}</p>
              <ul className="my-7 grid gap-4">
                {e.k.map((e) => (
                  <li key={e} className={cx('flex items-center gap-3', index !== 1 && 'text-muted')}>
                    <CircleCheck size={20} strokeWidth={1.5} className={index === 1 ? '' : 'text-accent'} />
                    {e}
                  </li>
                ))}
              </ul>
              <Button
                to={e.to}
                variant={index === 1 ? 'white' : 'primary'}
                arrow
                className="mt-auto self-start"
              >
                {e.b}
              </Button>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function CallToAction() {
  const { L } = useLang();
  return (
    <section className="relative overflow-hidden py-24">
      <svg
        aria-hidden
        viewBox="0 0 1200 480"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 size-full"
      >
        <path d={WORLD_MAP_PATH} fill="var(--map)" />
        {[
          [230, 130],
          [330, 270],
          [860, 110],
          [960, 210],
          [1050, 340],
        ].map(([e, t]) => (
          <circle key={e} cx={e} cy={t} r="4" fill="#6630cb" />
        ))}
      </svg>
      <Reveal className="wrap relative text-center">
        <Heading
          center
          pill={L('Commencer', 'Get started')}
          a={L('Prêt à transformer', 'Ready to Transform')}
          hl={L('vos compétences', 'Your Skills')}
          b={L('et construire votre avenir ?', 'and Build Your Future?')}
        />
        <p className="mx-auto mt-5 max-w-lg leading-relaxed text-muted">
          {L(
            'Créez votre compte gratuit, choisissez une formation et avancez une leçon à la fois.',
            'Create your free account, choose a course and move forward one lesson at a time.',
          )}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button to="/courses" arrow>
            {L('Voir les formations', 'Explore Courses')}
          </Button>
          <Button to="/signup" variant="outline" arrow>
            {L('Créer mon compte gratuit', 'Create Your Free Account')}
          </Button>
        </div>
      </Reveal>
    </section>
  );
}

export function FaqSection() {
  const { L } = useLang();
  const { faqs } = useContent();
  return (
    <section className="wrap grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-24">
      <div className="flex flex-col">
        <Heading
          pill={L('Besoin d’aide', 'Need help')}
          a={L('Questions', 'Frequently Asked')}
          hl={L('fréquentes', 'Questions')}
        />
        <p className="mt-6 max-w-sm leading-relaxed text-muted">
          {L(
            'Les réponses essentielles sur les formations, l’inscription et votre espace personnel.',
            'The essentials about courses, registration and your personal space.',
          )}
        </p>
        <div className="mt-10 max-w-[370px] rounded-[26px] border border-line p-7 lg:mt-auto">
          <h3 className="text-2xl font-medium">{L('Encore une question ?', 'Still have a question?')}</h3>
          <p className="mb-6 mt-2 text-muted">
            {L('Écrivez-moi, je vous réponds personnellement.', 'Write to me and I will reply personally.')}
          </p>
          <Button to="/contact" variant="outline" arrow>
            {L('Poser une question', 'Ask a Question')}
          </Button>
        </div>
      </div>
      <FaqList items={faqs} />
    </section>
  );
}
