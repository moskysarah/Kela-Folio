import { Award, ExternalLink } from 'lucide-react';
import { useLang } from '../context/LangContext';
import { useContent } from '../context/ContentContext';
import { Page } from '../components/layout';
import { Button, Heading, IconCircle, Media, Reveal } from '../components/ui';
import { cx, safeUrl } from '../lib/utils';
import { Timeline } from './About';

export function Profile() {
  const { L, T } = useLang();
  const { site } = useContent();
  return (
    <Page>
      <Heading
        as="h1"
        pill={L('Mon profil', 'My profile')}
        a={L('Compétences, certifications et', 'Skills, certifications and')}
        hl={L('réalisations', 'projects')}
      />
      <section className="mt-14">
        <h2 className="text-2xl">{L('Compétences', 'Skills')}</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {site.skills.map((skill, index) => (
            <Reveal key={index} delay={(index % 3) * 70}>
              <div className={cx('card h-full p-6', index === 1 && 'on')}>
                <h3 className="text-xl font-medium">{T(skill.group)}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {skill.items
                    .split(',')
                    .map((item) => item.trim())
                    .filter(Boolean)
                    .map((item) => (
                      <li
                        key={item}
                        className={cx(
                          'rounded-full border px-3 py-1 text-sm',
                          index === 1 ? 'border-white/50' : 'border-line text-muted',
                        )}
                      >
                        {item}
                      </li>
                    ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="mt-16">
        <h2 className="text-2xl">{L('Réalisations', 'Projects')}</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {site.projects.map((project, index) => (
            <Reveal key={index} delay={(index % 3) * 70}>
              <article className="card flex h-full flex-col p-5">
                <Media src={project.image} alt="" className="aspect-[1.5] w-full rounded-2xl object-cover" />
                <p className="mt-4 text-xs font-bold uppercase text-muted">{project.tags}</p>
                <h3 className="mt-1 text-xl font-medium">{T(project.title)}</h3>
                <p className="mt-2 text-muted">{T(project.text)}</p>
                {safeUrl(project.url) && (
                  <a
                    href={safeUrl(project.url)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 font-semibold text-accent"
                  >
                    {L('Voir le projet', 'View project')}
                    <ExternalLink size={16} />
                  </a>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="mt-16">
        <h2 className="text-2xl">{L('Certifications', 'Certifications')}</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {site.certifications.map((certification, index) => (
            <article key={index} className="card flex items-center gap-5 p-5">
              {certification.image ? (
                <Media
                  src={certification.image}
                  alt=""
                  className="h-24 w-32 shrink-0 rounded-2xl object-cover"
                />
              ) : (
                <IconCircle icon={Award} className="size-16" />
              )}
              <div>
                <h3 className="text-lg font-medium">{T(certification.title)}</h3>
                <p className="text-muted">
                  {certification.issuer}
                  {' · '}
                  {certification.year}
                </p>
                {safeUrl(certification.url) && (
                  <a
                    href={safeUrl(certification.url)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block font-semibold text-accent underline"
                  >
                    {L('Vérifier', 'Verify')}
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="mt-16">
        <h2 className="mb-8 text-2xl">{L('Expériences', 'Experience')}</h2>
        <div className="ml-5">
          <Timeline />
        </div>
      </section>
      <div className="mt-14 flex flex-wrap gap-4">
        <Button to="/contact" arrow>
          {L('Me contacter', 'Contact me')}
        </Button>
        <Button to="/courses" variant="outline" arrow>
          {L('Voir mes formations', 'See my courses')}
        </Button>
      </div>
    </Page>
  );
}
