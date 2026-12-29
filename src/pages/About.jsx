import { BriefcaseBusiness, CodeXml, GraduationCap, School } from 'lucide-react';
import { useLang } from '../context/LangContext';
import { useContent } from '../context/ContentContext';
import { Button, Heading, IconCircle, Media, Reveal, RichText } from '../components/ui';
import { Page } from '../components/layout';
import { CallToAction } from '../components/home';

export const EXPERIENCE_ICONS = {
  training: School,
  teaching: GraduationCap,
  dev: CodeXml,
  education: BriefcaseBusiness,
};

export function Timeline() {
  const { L, T } = useLang();
  const { site } = useContent();
  const kinds = {
    training: L('Formation', 'Training'),
    teaching: L('Enseignement', 'Teaching'),
    dev: L('Développement', 'Development'),
    education: L('Études', 'Education'),
  };
  return (
    <ol className="relative grid gap-6 border-l border-line pl-8">
      {site.experiences.map((experience, index) => (
        <li key={index} className="relative">
          <IconCircle
            icon={EXPERIENCE_ICONS[experience.kind] ?? BriefcaseBusiness}
            size={18}
            className="absolute -left-[53px] top-5 size-10"
          />
          <Reveal className="card p-6">
            <p className="text-sm text-muted">
              {kinds[experience.kind]}
              {' · '}
              {experience.period}
            </p>
            <h3 className="mt-1 text-xl font-medium">{T(experience.title)}</h3>
            <p className="font-semibold text-accent">{experience.org}</p>
            <p className="mt-2 leading-relaxed text-muted">{T(experience.text)}</p>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}

export function About() {
  const { L, T } = useLang();
  const { site } = useContent();
  const person = site.profile;
  return (
    <>
      <Page>
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <Heading as="h1" pill={L('À propos', 'About me')} a={L('Je suis', 'I am')} hl={person.name} />
            <p className="mb-5 mt-4 font-display text-xl">{T(person.headline)}</p>
            <RichText>{T(person.bio)}</RichText>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button to="/profile" arrow>
                {L('Voir mon profil', 'View my profile')}
              </Button>
              <Button to="/courses" variant="outline" arrow>
                {L('Voir mes formations', 'See my courses')}
              </Button>
            </div>
          </div>
          <Media
            src={person.photo}
            alt={L('Portrait de la formatrice', 'Portrait of the instructor')}
            className="aspect-[387/282] w-full rounded-[28px] object-cover object-top"
          />
        </div>
        <section className="mt-20">
          <Heading a={L('Mon', 'My')} hl={L('parcours', 'journey')} />
          <p className="mb-10 mt-4 max-w-2xl text-muted">
            {L(
              'Kadea Academy fait partie de mon parcours de formation et professionnel. Cette plateforme est un projet personnel, sans affiliation officielle.',
              'Kadea Academy is part of my training and professional journey. This platform is a personal project with no official affiliation.',
            )}
          </p>
          <div className="ml-5">
            <Timeline />
          </div>
        </section>
      </Page>
      <CallToAction />
    </>
  );
}
