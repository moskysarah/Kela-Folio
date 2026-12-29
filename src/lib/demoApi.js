import { demoDb } from '../data/seed';
import { storage } from './storage';
import { AppError } from './errors';

export const hash = (text) => {
  let value = 5381;
  for (let n of 'demo' + text) value = Math.imul(value, 33) ^ n.charCodeAt(0);
  return (value >>> 0).toString(36);
};

// La clé dépend des contenus : si vous modifiez src/data/, la démo se met à jour toute seule.
const DB_PREFIX = 'academy-demo-db-';
export const DB_KEY = DB_PREFIX + hash(JSON.stringify(demoDb));
try {
  Object.keys(localStorage)
    .filter((key) => key.startsWith(DB_PREFIX) && key !== DB_KEY)
    .forEach((key) => localStorage.removeItem(key));
} catch {}

export const SESSION_KEY = 'academy-demo-session';

export const freshDb = () =>
  structuredClone({
    ...demoDb,
    pw: {},
  });

export let demoData = (() => {
  try {
    return JSON.parse(storage.get(DB_KEY) ?? '');
  } catch {
    return freshDb();
  }
})();

export const persist = () => {
  if (!storage.set(DB_KEY, JSON.stringify(demoData))) {
    throw new AppError('quota');
  }
};

export const listeners = new Set();

export const emit = (event) => listeners.forEach((listener) => listener(event));

export const sessionId = () => storage.get(SESSION_KEY);

export const currentUser = () => demoData.profiles.find((profile) => profile.id === sessionId()) ?? null;

export const randomId = () => Math.random().toString(36).slice(2) + Date.now().toString(36);

export const OWNED_TABLES = ['enrollments', 'progress'];

export const ENROLLED_TABLES = ['lesson_contents', 'resources'];

export const table = (name) => demoData[name];

export const requireAdmin = () => {
  if (currentUser()?.role !== 'admin') {
    throw new AppError('forbidden');
  }
};

export const CASCADE = {
  courses: [
    ['modules', 'course_id'],
    ['lessons', 'course_id'],
    ['lesson_contents', 'course_id'],
    ['resources', 'course_id'],
    ['enrollments', 'course_id'],
    ['progress', 'course_id'],
  ],
  modules: [['lessons', 'module_id']],
  lessons: [
    ['lesson_contents', 'id'],
    ['progress', 'lesson_id'],
  ],
};

export function removeCascade(name, id) {
  for (let [n, r] of CASCADE[name] ?? [])
    for (let e of table(n).filter((e) => e[r] === id)) removeCascade(n, e.id);
  demoData[name] = table(name).filter((e) => e.id !== id);
}

export const demoApi = {
  async list(name, filters) {
    const rows = table(name).filter(
      (n) =>
        (function (e, t) {
          const user = currentUser();
          return user?.role === 'admin'
            ? true
            : e === 'profiles'
              ? t.id === user?.id
              : e === 'messages'
                ? false
                : OWNED_TABLES.includes(e)
                  ? !!user && t.user_id === user.id
                  : ENROLLED_TABLES.includes(e)
                    ? !!user &&
                      demoData.enrollments.some(
                        (enrollment) =>
                          enrollment.user_id === user.id && enrollment.course_id === t.course_id,
                      )
                    : e === 'modules' || e === 'lessons'
                      ? demoData.courses.some((course) => course.id === t.course_id && course.published)
                      : t.published !== false;
        })(name, n) && Object.entries(filters ?? {}).every(([e, t]) => n[e] === t),
    );
    const handle = (e) => String(e.published_at ?? e.created_at ?? '');
    return structuredClone(rows).sort(
      (t, n) =>
        Number(t.position ?? 0) - Number(n.position ?? 0) ||
        (['posts', 'messages', 'profiles'].includes(name) ? handle(n).localeCompare(handle(t)) : 0),
    );
  },
  async insert(name, values) {
    const user = currentUser();
    const now = new Date().toISOString();
    if (OWNED_TABLES.includes(name)) {
      if (!user) {
        throw new AppError('forbidden');
      }
      const i = values;
      if (
        table(name).some(
          (t) =>
            t.user_id === user.id &&
            (name === 'progress' ? t.lesson_id === i.lesson_id : t.course_id === i.course_id),
        )
      ) {
        return;
      }
      table(name).push({
        id: randomId(),
        last_lesson_id: null,
        created_at: now,
        completed_at: now,
        ...values,
        user_id: user.id,
      });
    } else if (name === 'messages') {
      table(name).push({
        id: randomId(),
        created_at: now,
        handled: false,
        ...values,
      });
    } else {
      throw new AppError('forbidden');
    }
    persist();
  },
  async save(name, values) {
    requireAdmin();
    const row = values;
    if (row.slug && table(name).some((e) => e.slug === row.slug && e.id !== row.id)) {
      throw new AppError('duplicate');
    }
    const position = table(name).findIndex((e) => e.id === row.id);
    const backup = structuredClone(table(name));
    position >= 0 ? (table(name)[position] = structuredClone(row)) : table(name).push(structuredClone(row));
    try {
      persist();
    } catch (error) {
      throw ((demoData[name] = backup), error);
    }
  },
  async update(name, id, values) {
    const user = currentUser();
    const row = table(name).find((e) => e.id === id);
    if (
      !user ||
      !row ||
      !(user.role === 'admin' || row.user_id === user.id || (name === 'profiles' && id === user.id))
    ) {
      throw new AppError('forbidden');
    }
    const { role, email, ...changes } = values;
    const backup = {
      ...row,
    };
    Object.assign(row, changes);
    try {
      persist();
    } catch (error) {
      throw (Object.assign(row, backup), error);
    }
  },
  async remove(name, id) {
    const user = currentUser();
    const row = table(name).find((e) => e.id === id);
    if (!(user?.role === 'admin' || (OWNED_TABLES.includes(name) && row?.user_id === user?.id))) {
      throw new AppError('forbidden');
    }
    if (name === 'categories' && demoData.courses.some((course) => course.category_id === id)) {
      throw new AppError('linked');
    }
    removeCascade(name, id);
    persist();
  },
  async me() {
    return structuredClone(currentUser());
  },
  onAuth(listener) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
  async signUp(values) {
    const email = values.email.trim().toLowerCase();
    if (demoData.profiles.some((profile) => profile.email === email)) {
      throw new AppError('exists');
    }
    const profile2 = {
      id: randomId(),
      first_name: values.first_name,
      last_name: values.last_name,
      email,
      avatar: '',
      goal: '',
      role: 'learner',
      created_at: new Date().toISOString(),
    };
    demoData.profiles.push(profile2);
    demoData.pw[profile2.id] = hash(values.password);
    persist();
    storage.set(SESSION_KEY, profile2.id);
    emit('SIGNED_IN');
    return {
      confirm: false,
    };
  },
  async signIn(email, password) {
    const profile2 = demoData.profiles.find((profile) => profile.email === email.trim().toLowerCase());
    if (!profile2 || demoData.pw[profile2.id] !== hash(password)) {
      throw new AppError('credentials');
    }
    storage.set(SESSION_KEY, profile2.id);
    emit('SIGNED_IN');
  },
  async signOut() {
    storage.del(SESSION_KEY);
    emit('SIGNED_OUT');
  },
  async requestReset() {
    throw new AppError('demo-email');
  },
  async setPassword(password) {
    const user = currentUser();
    if (!user) {
      throw new AppError('forbidden');
    }
    demoData.pw[user.id] = hash(password);
    persist();
  },
  async deleteAccount() {
    const user = currentUser();
    if (!user || user.role === 'admin') {
      throw new AppError('forbidden');
    }
    demoData.enrollments = demoData.enrollments.filter((enrollment) => enrollment.user_id !== user.id);
    demoData.progress = demoData.progress.filter((item) => item.user_id !== user.id);
    demoData.profiles = demoData.profiles.filter((profile) => profile.id !== user.id);
    delete demoData.pw[user.id];
    persist();
    storage.del(SESSION_KEY);
    emit('SIGNED_OUT');
  },
  async upload(file) {
    if (!file.type.startsWith('image/')) {
      throw new AppError('demo-upload');
    }
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, 900 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL('image/webp', 0.8);
  },
  async signedUrl() {
    return '';
  },
};

export const demoLogin = (userId) => {
  storage.set(SESSION_KEY, userId);
  emit('SIGNED_IN');
};

export const resetDemo = () => {
  demoData = freshDb();
  persist();
  storage.del(SESSION_KEY);
  window.location.reload();
};