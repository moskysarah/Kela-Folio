import { createClient } from '@supabase/supabase-js';
import { DEMO, HASH_ROUTER, SUPABASE_KEY, SUPABASE_URL } from './config';
import { AppError } from './errors';

export const supabase = DEMO
  ? createClient('https://demo.invalid', 'demo', {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
    })
  : createClient(SUPABASE_URL, SUPABASE_KEY);

export const ORDER = {
  categories: ['position', true],
  courses: ['position', true],
  modules: ['position', true],
  lessons: ['position', true],
  resources: ['position', true],
  faqs: ['position', true],
  kb: ['position', true],
  testimonials: ['position', true],
  posts: ['published_at', false],
  messages: ['created_at', false],
  profiles: ['created_at', false],
};

export const check = (error) => {
  if (!error) {
    return;
  }
  const text = `${error.code ?? ''} ${error.message}`.toLowerCase();
  throw text.includes('invalid_credentials') || text.includes('invalid login')
    ? new AppError('credentials')
    : text.includes('email_not_confirmed') || text.includes('not confirmed')
      ? new AppError('unconfirmed')
      : text.includes('already registered') || text.includes('user_already_exists')
        ? new AppError('exists')
        : text.includes('weak_password')
          ? new AppError('weak')
          : text.includes('rate')
            ? new AppError('rate')
            : text.includes('23505')
              ? new AppError('duplicate')
              : text.includes('23503')
                ? new AppError('linked')
                : text.includes('42501') || text.includes('row-level')
                  ? new AppError('forbidden')
                  : (console.error(error), new AppError('unknown'));
};

export const appUrl = (path) =>
  window.location.origin + (HASH_ROUTER ? window.location.pathname + '#' : '') + path;

export const supabaseApi = {
  async list(name, filters) {
    const items = [];
    for (let r = 0; ; r += 1e3) {
      let i = supabase.from(name).select('*');
      for (let [e, n] of Object.entries(filters ?? {})) i = i.eq(e, n);
      const a = ORDER[name];
      a &&
        (i = i.order(a[0], {
          ascending: a[1],
        }));
      const { data, error } = await i.order('id').range(r, r + 1e3 - 1);
      check(error);
      items.push(...(data ?? []));
      if ((data?.length ?? 0) < 1e3) {
        return items;
      }
    }
  },
  async insert(name, values) {
    check((await supabase.from(name).insert(values)).error);
  },
  async save(name, values) {
    check((await supabase.from(name).upsert(values)).error);
  },
  async update(name, id, values) {
    check((await supabase.from(name).update(values).eq('id', id)).error);
  },
  async remove(name, id) {
    check((await supabase.from(name).delete().eq('id', id)).error);
  },
  async me() {
    const { data } = await supabase.auth.getUser();
    if (!data.user) {
      return null;
    }
    const profile = await supabase
      .from('profiles')
      .select('id,first_name,last_name,email,avatar,goal,role,created_at')
      .eq('id', data.user.id)
      .maybeSingle();
    check(profile.error);
    return profile.data;
  },
  onAuth(listener) {
    const { data } = supabase.auth.onAuthStateChange((t) => {
      setTimeout(() => listener(t), 0);
    });
    return () => data.subscription.unsubscribe();
  },
  async signUp(values) {
    const { data, error } = await supabase.auth.signUp({
      email: values.email,
      password: values.password,
      options: {
        emailRedirectTo: appUrl('/dashboard'),
        data: {
          first_name: values.first_name,
          last_name: values.last_name,
          terms: true,
        },
      },
    });
    check(error);
    return {
      confirm: !data.session,
    };
  },
  async signIn(email, password) {
    check(
      (
        await supabase.auth.signInWithPassword({
          email,
          password,
        })
      ).error,
    );
  },
  async signOut() {
    await supabase.auth.signOut();
  },
  async requestReset(email) {
    check(
      (
        await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: appUrl('/reset-password'),
        })
      ).error,
    );
  },
  async setPassword(password) {
    check(
      (
        await supabase.auth.updateUser({
          password,
        })
      ).error,
    );
  },
  async deleteAccount() {
    check((await supabase.rpc('delete_my_account')).error);
    await supabase.auth.signOut({
      scope: 'local',
    });
  },
  async upload(file, bucket, folder) {
    const extension = (file.name.split('.').pop() ?? 'bin').toLowerCase().replace(/[^a-z0-9]/g, '');
    const text = `${folder}/${crypto.randomUUID()}.${extension}`;
    const { error } = await supabase.storage.from(bucket).upload(text, file, {
      contentType: file.type,
    });
    if (error) {
      throw (console.error(error), new AppError('upload'));
    }
    return bucket === 'media'
      ? supabase.storage.from(bucket).getPublicUrl(text).data.publicUrl
      : `storage:${bucket}/${text}`;
  },
  async signedUrl(reference) {
    const [, bucket, path] = reference.match(/^storage:([^/]+)\/(.+)$/) ?? [];
    if (!bucket) {
      return '';
    }
    const { data } = await supabase.storage.from(bucket).createSignedUrl(path, 10800);
    return data?.signedUrl ?? '';
  },
};

export const askChat = async (body) => {
  const { data, error } = await supabase.functions.invoke('chat', {
    body,
  });
  if (error || !data?.answer) {
    throw new AppError('unknown');
  }
  return data.answer;
};
