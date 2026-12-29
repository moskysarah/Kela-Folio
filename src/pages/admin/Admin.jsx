import { NavLink, useParams } from 'react-router-dom';
import {
  Award,
  BookOpen,
  Bot,
  CircleQuestionMark,
  FileText,
  FolderTree,
  Inbox,
  LayoutDashboard,
  Quote,
  UserRoundCog,
  Users,
} from 'lucide-react';
import { useLang } from '../../context/LangContext';
import { label } from './fields';
import { AdminHome } from './AdminHome';
import { AdminCourse } from './AdminCourse';
import { AdminCourses } from './AdminCourses';
import { AdminLearners } from './AdminLearners';
import { AdminMessages } from './AdminMessages';
import { AdminSite } from './AdminSite';
import { SCREENS } from './screens';
import { AdminTable } from './AdminTable';
import { NotFound } from '../NotFound';
import { cx } from '../../lib/utils';

export function Admin() {
  const { section = '', id } = useParams();
  const { T } = useLang();
  const sections = [
    ['', LayoutDashboard, label('Tableau de bord', 'Dashboard')],
    ['courses', BookOpen, label('Formations', 'Courses')],
    ['categories', FolderTree, label('Catégories', 'Categories')],
    ['learners', Users, label('Apprenants', 'Learners')],
    ['messages', Inbox, label('Messages', 'Messages')],
    ['posts', FileText, label('Articles', 'Articles')],
    ['testimonials', Quote, label('Témoignages', 'Testimonials')],
    ['faq', CircleQuestionMark, label('FAQ', 'FAQ')],
    ['chatbot', Bot, label('Chatbot', 'Chatbot')],
    ['site', UserRoundCog, label('Profil et site', 'Profile and site')],
  ];
  const screen =
    section === '' ? (
      <AdminHome />
    ) : section === 'courses' ? (
      id ? (
        <AdminCourse key={id} id={id} />
      ) : (
        <AdminCourses />
      )
    ) : section === 'learners' ? (
      <AdminLearners />
    ) : section === 'messages' ? (
      <AdminMessages />
    ) : section === 'site' ? (
      <AdminSite />
    ) : Object.hasOwn(SCREENS, section) ? (
      <AdminTable key={section} screen={section} />
    ) : (
      <NotFound />
    );
  return (
    <div className="wrap grid gap-8 py-10 lg:grid-cols-[240px_1fr]">
      <aside className="min-w-0">
        <nav
          aria-label="Administration"
          className="card flex gap-1 overflow-x-auto p-3 lg:sticky lg:top-24 lg:grid"
        >
          <p className="hidden items-center gap-2 px-3 py-2 font-display font-semibold lg:flex">
            <Award size={18} className="text-accent" />
            Administration
          </p>
          {sections.map(([e, Icon, r]) => (
            <NavLink
              key={e}
              end={!e}
              to={`/admin${e && '/' + e}`}
              className={({ isActive }) =>
                cx(
                  'flex min-h-11 items-center gap-3 whitespace-nowrap rounded-xl px-3 text-sm font-semibold',
                  isActive ? 'grad' : 'text-muted hover:bg-soft hover:text-fg',
                )
              }
            >
              <Icon size={18} />
              {T(r)}
            </NavLink>
          ))}
        </nav>
      </aside>
      <div className="min-w-0">{screen}</div>
    </div>
  );
}
