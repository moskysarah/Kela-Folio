import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { useLang } from '../../context/LangContext';
import { useContent } from '../../context/ContentContext';
import { useUi } from '../../context/UiContext';
import { AdminTitle, EditModal, RowActions, useAction, withIdAndSlug } from './shared';
import { Button, DemoBadge, EmptyState, Media } from '../../components/ui';
import { api } from '../../lib/api';
import { blankCourse, courseFields } from './screens';

export function AdminCourses() {
  const { L, T } = useLang();
  const { courses, categories, lessons, reload } = useContent();
  const { confirm } = useUi();
  const { run } = useAction();
  const navigate = useNavigate();
  const [creating, setCreating] = useState(false);
  return (
    <>
      <AdminTitle title={L('Formations', 'Courses')}>
        <Button onClick={() => setCreating(true)} disabled={!categories.length}>
          <Plus size={17} />
          {L('Ajouter une formation', 'Add a course')}
        </Button>
      </AdminTitle>
      <ul className="grid gap-3">
        {courses.map((course) => (
          <li key={course.id} className="card flex flex-wrap items-center gap-4 !rounded-2xl p-4">
            <Media src={course.thumbnail} alt="" className="h-16 w-24 rounded-lg object-cover" />
            <div className="min-w-[180px] flex-1">
              <Link to={`/admin/courses/${course.id}`} className="font-semibold hover:text-accent">
                {T(course.title)}
              </Link>
              <p className="mt-1 flex flex-wrap gap-2 text-sm text-muted">
                {T(categories.find((category) => category.id === course.category_id)?.title)}
                {' · '}
                {lessons.filter((lesson) => lesson.course_id === course.id).length} {L('leçons', 'lessons')}
                {' · '}
                {course.published ? L('Publié', 'Published') : L('Brouillon', 'Draft')}
                {course.is_demo && <DemoBadge />}
              </p>
            </div>
            <RowActions
              name={T(course.title)}
              onEdit={() => navigate(`/admin/courses/${course.id}`)}
              onDelete={async () => {
                (await confirm(
                  L(
                    `Supprimer « ${T(course.title)} », ses leçons et la progression des apprenants ?`,
                    `Delete “${T(course.title)}”, its lessons and learners’ progress?`,
                  ),
                )) &&
                  (await run(
                    async () => {
                      await api.remove('courses', course.id);
                      await reload('courses', 'modules', 'lessons');
                    },
                    L('Formation supprimée.', 'Course deleted.'),
                  ));
              }}
            />
          </li>
        ))}
      </ul>
      {!courses.length && (
        <EmptyState>{L('Ajoutez votre première formation.', 'Add your first course.')}</EmptyState>
      )}
      {creating && (
        <EditModal
          title={L('Nouvelle formation', 'New course')}
          fields={courseFields(categories)}
          value={blankCourse(categories[0].id, courses.length + 1)}
          onClose={() => setCreating(false)}
          folder="courses"
          onSave={async (e) => {
            const t = withIdAndSlug(e);
            await api.save('courses', t);
            await reload('courses');
            navigate(`/admin/courses/${t.id}`);
          }}
        />
      )}
    </>
  );
}
