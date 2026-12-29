import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { useLang } from '../context/LangContext';
import { useContent } from '../context/ContentContext';
import { SOCIALS } from './icons';
import { safeUrl } from '../lib/utils';
import { DEMO } from '../lib/config';

export function Footer() {
  const { L, T } = useLang();
  const { site, categories } = useContent();
  const visible__SOCIALS = SOCIALS.filter((e) => safeUrl(site.socials[e.key]));
  const Block = ({ t: t2, items }) => (
    <div>
      <h2 className="text-xl font-medium">{t2}</h2>
      <ul className="mt-4 grid gap-1">
        {items.map(([e, t]) => (
          <li key={e + t}>
            <Link to={e} className="inline-block py-1.5 text-muted hover:text-accent">
              {t}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
  const contact = site.contact;
  return (
    <footer className="mt-10 overflow-hidden">
      <div className="wrap grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-5">
        <Block
          t={L('Liens rapides', 'Quick Links')}
          items={[
            ['/', L('Accueil', 'Home')],
            ['/about', L('À propos', 'About Me')],
            ['/courses', L('Formations', 'Courses')],
            ['/profile', L('Mon profil', 'My Profile')],
            ['/contact', 'Contact'],
          ]}
        />
        <Block
          t={L('Formations', 'Courses')}
          items={categories.map((category) => [`/categories/${category.slug}`, T(category.title)])}
        />
        <Block
          t={L('Ressources', 'Learning Resources')}
          items={[
            ['/blog', L('Blog et articles', 'Blog & articles')],
            ['/faq', L('Questions fréquentes', 'FAQ')],
            ['/dashboard/resources', L('Mes ressources', 'My resources')],
            ['/dashboard', L('Espace apprenant', 'Learner space')],
          ]}
        />
        <div>
          <h2 className="text-xl font-medium">{L('Réseaux sociaux', 'Social Media')}</h2>
          <ul className="mt-4 grid gap-1">
            {visible__SOCIALS.length ? (
              visible__SOCIALS.map((e) => (
                <li key={e.key}>
                  <a
                    href={safeUrl(site.socials[e.key])}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 py-1.5 text-muted hover:text-accent"
                  >
                    <span className="text-accent">{e.icon}</span>
                    {e.label}
                  </a>
                </li>
              ))
            ) : (
              <li className="text-sm text-muted">
                {L('[À COMPLÉTER dans l’administration]', '[TO COMPLETE in the admin area]')}
              </li>
            )}
          </ul>
        </div>
        <div className="col-span-2 lg:col-span-1">
          <h2 className="text-xl font-medium">{L('Contact', 'Contact Us')}</h2>
          <ul className="mt-4 grid gap-3 text-muted">
            {contact.email && (
              <li>
                <a href={`mailto:${contact.email}`} className="flex gap-3 break-all hover:text-accent">
                  <Mail size={18} className="mt-0.5 shrink-0 text-accent" />
                  {contact.email}
                </a>
              </li>
            )}
            {contact.phone && (
              <li>
                <a
                  href={`tel:${contact.phone.replace(/[^+\d]/g, '')}`}
                  className="flex gap-3 hover:text-accent"
                >
                  <Phone size={18} className="mt-0.5 shrink-0 text-accent" />
                  {contact.phone}
                </a>
              </li>
            )}
            {contact.location && (
              <li className="flex gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-accent" />
                {contact.location}
              </li>
            )}
            <li>
              <Link to="/contact" className="hover:text-accent">
                {L('Écrire un message', 'Send a message')}
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="wrap mt-10 border-t border-line pt-6 text-sm text-muted">
        <p className="mb-4">
          {L(
            'Plateforme personnelle et indépendante, sans affiliation officielle avec Kadea Academy.',
            'Personal, independent platform with no official affiliation with Kadea Academy.',
          )}
          {DEMO &&
            ` ${L('Mode démonstration : les photos sont provisoires.', 'Demo mode: photos are placeholders.')}`}
        </p>
        <div className="flex flex-wrap justify-between gap-4">
          <p>
            {'© '}
            {new Date().getFullYear()} {site.brand}
            {'. '}
            {L('Tous droits réservés.', 'All rights reserved.')}
          </p>
          <nav aria-label={L('Informations légales', 'Legal')} className="flex flex-wrap gap-x-5 gap-y-2">
            <Link to="/legal/notice" className="hover:text-accent">
              {L('Mentions légales', 'Legal Notice')}
            </Link>
            <Link to="/legal/privacy" className="hover:text-accent">
              {L('Confidentialité', 'Privacy Policy')}
            </Link>
            <Link to="/legal/terms" className="hover:text-accent">
              {L('Conditions d’utilisation', 'Terms and Conditions')}
            </Link>
          </nav>
        </div>
      </div>
      
    </footer>
  );
}
