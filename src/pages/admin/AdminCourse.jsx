import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Pencil, Plus } from 'lucide-react';
import { useLang } from '../../context/LangContext';
import { useContent } from '../../context/ContentContext';
import { useUi } from '../../context/UiContext';
import { AdminTitle, EditModal, RowActions, useAction, withIdAndSlug } from './shared';
import { api } from '../../lib/api';
import { NotFound } from '../NotFound';
import { newId } from '../../lib/utils';
import { courseFields, lessonFields, moduleFields, resourceFields } from './screens';
import { Button } from '../../components/ui';
import { emptyBi } from './fields';

export function AdminCourse({ id }) {
  const { L, T } = useLang();
  const { courses, categories, modules, lessons, reload } = useContent();
  const { confirm } = useUi();
  const { run } = useAction();
  const [editing, setEditing] = useState(null);
  const [resources, setResources] = useState([]);
  const course = courses.find((course2) => course2.id === id);
  const loadResources = useCallback(
    () =>
      api
        .list('resources', {
          course_id: id,
        })
        .then(setResources),
    [id],
  );
  useEffect(() => {
    loadResources().catch(console.error);
  }, [loadResources]);
  if (!course) {
    return <NotFound />;
  }
  const visibleModules = modules.filter((module) => module.course_id === id);
  const saveRow = (t, n) =>
    api.save(t, {
      ...n,
      id: n.id ?? newId(),
      course_id: id,
    });
  const saveLesson = async (t) => {
    const n = t.id ?? newId();
    await api.save('lessons', {
      id: n,
      course_id: id,
      module_id: t.module_id,
      title: t.title,
      duration_min: t.duration_min,
      position: t.position ?? 0,
    });
    await api.save('lesson_contents', {
      id: n,
      course_id: id,
      video_url: t.video_url,
      body: t.body,
    });
    await reload('lessons');
  };
  const remove = async (e, n, r, i) => {
    (await confirm(`${L('Supprimer définitivement', 'Permanently delete')} « ${r} » ?`)) &&
      (await run(
        async () => {
          await api.remove(e, n);
          await i();
        },
        L('Élément supprimé.', 'Item deleted.'),
      ));
  };
  const editModule = (e) =>
    setEditing({
      title: e.id ? L('Modifier le module', 'Edit module') : L('Nouveau module', 'New module'),
      fields: moduleFields,
      value: e,
      save: async (e) => {
        await saveRow('modules', e);
        await reload('modules');
      },
    });
  const editResource = (e) =>
    setEditing({
      title: L('Ressource', 'Resource'),
      fields: resourceFields,
      value: e,
      save: async (e) => {
        await saveRow('resources', e);
        await loadResources();
      },
      bucket: 'course-files',
    });
  return (
    <>
      <Link to="/admin/courses" className="text-muted hover:text-accent">
        {'← '}
        {L('Formations', 'Courses')}
      </Link>
      <div className="mt-4" />
      <AdminTitle title={T(course.title)}>
        <Button to={`/courses/${course.slug}`} variant="outline">
          {L('Voir la page', 'View page')}
        </Button>
        <Button
          onClick={() =>
            setEditing({
              title: L('Modifier la formation', 'Edit course'),
              fields: courseFields(categories),
              value: course,
              save: async (e) => {
                await api.save('courses', withIdAndSlug(e));
                await reload('courses');
              },
            })
          }
        >
          <Pencil size={16} />
          {L('Modifier la fiche', 'Edit details')}
        </Button>
      </AdminTitle>
      <div className="grid gap-5">
        {visibleModules.map((visibleModule, index) => {
          const visibleLessons = lessons.filter((lesson) => lesson.module_id === visibleModule.id);
          return (
            <section key={visibleModule.id} className="card p-5">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-lg font-medium">
                  <span className="text-accent">{index + 1}.</span> {T(visibleModule.title)}
                </h2>
                <RowActions
                  name={T(visibleModule.title)}
                  onEdit={() => editModule(visibleModule)}
                  onDelete={() =>
                    remove('modules', visibleModule.id, T(visibleModule.title), () =>
                      reload('modules', 'lessons'),
                    )
                  }
                />
              </div>
              <ul className="mt-3 divide-y divide-line">
                {visibleLessons.map((visibleLesson) => (
                  <li key={visibleLesson.id} className="flex items-center justify-between gap-3 py-2">
                    <span>{T(visibleLesson.title)}</span>
                    <RowActions
                      name={T(visibleLesson.title)}
                      onEdit={() =>
                        ((e) =>
                          run(async () => {
                            const n = (
                              await api.list('lesson_contents', {
                                id: e.id,
                              })
                            )[0];
                            setEditing({
                              title: L('Modifier la leçon', 'Edit lesson'),
                              fields: lessonFields,
                              value: {
                                ...e,
                                video_url: n?.video_url ?? '',
                                body: n?.body ?? emptyBi(),
                              },
                              save: saveLesson,
                              bucket: 'course-files',
                            });
                          }, ''))(visibleLesson)
                      }
                      onDelete={() =>
                        remove('lessons', visibleLesson.id, T(visibleLesson.title), () => reload('lessons'))
                      }
                    />
                  </li>
                ))}
              </ul>
              <Button
                small
                variant="outline"
                className="mt-4"
                onClick={() =>
                  setEditing({
                    title: L('Nouvelle leçon', 'New lesson'),
                    fields: lessonFields,
                    value: {
                      module_id: visibleModule.id,
                      title: emptyBi(),
                      video_url: '',
                      body: emptyBi(),
                      duration_min: null,
                      position: visibleLessons.length + 1,
                    },
                    save: saveLesson,
                    bucket: 'course-files',
                  })
                }
              >
                <Plus size={15} />
                {L('Ajouter une leçon', 'Add a lesson')}
              </Button>
            </section>
          );
        })}
        <Button
          variant="outline"
          className="justify-self-start"
          onClick={() =>
            editModule({
              title: emptyBi(),
              position: visibleModules.length + 1,
            })
          }
        >
          <Plus size={17} />
          {L('Ajouter un module', 'Add a module')}
        </Button>
      </div>
      <h2 className="mb-4 mt-12 text-2xl">{L('Ressources pédagogiques', 'Learning resources')}</h2>
      <ul className="grid gap-3">
        {resources.map((resource) => (
          <li key={resource.id} className="card flex items-center justify-between gap-3 !rounded-2xl p-4">
            <span className="font-semibold">{T(resource.title)}</span>
            <RowActions
              name={T(resource.title)}
              onEdit={() => editResource(resource)}
              onDelete={() => remove('resources', resource.id, T(resource.title), loadResources)}
            />
          </li>
        ))}
      </ul>
      <Button
        variant="outline"
        className="mt-4"
        onClick={() =>
          editResource({
            title: emptyBi(),
            kind: 'link',
            url: '',
            position: resources.length + 1,
          })
        }
      >
        <Plus size={17} />
        {L('Ajouter une ressource', 'Add a resource')}
      </Button>
      {editing && (
        <EditModal
          {...editing}
          onClose={() => setEditing(null)}
          onSave={editing.save}
          folder={editing.bucket ? id : 'courses'}
        />
      )}
    </>
  );
}
