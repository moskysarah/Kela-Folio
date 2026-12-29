// Génère supabase/seed.sql à partir de src/data/seed.js : npm run seed:sql
import { writeFileSync } from 'node:fs';
import { publicSeed } from '../src/data/seed.js';

const quote = (value) => {
  if (value === null || value === undefined) return 'null';
  if (typeof value === 'number' || typeof value === 'boolean') return String(value);
  const text = typeof value === 'object' ? JSON.stringify(value) : value;
  return `'${text.replaceAll("'", "''")}'`;
};

const order = ['site', 'categories', 'courses', 'modules', 'lessons', 'lesson_contents', 'resources', 'faqs', 'kb', 'posts', 'testimonials'];
const sql = order.map((table) => {
  const rows = publicSeed[table];
  const columns = Object.keys(rows[0]);
  const values = rows.map((row) => `  (${columns.map((column) => quote(row[column])).join(', ')})`);
  return `insert into public.${table} (${columns.join(', ')}) values\n${values.join(',\n')}\non conflict (id) do nothing;`;
});
writeFileSync(
  new URL('../supabase/seed.sql', import.meta.url),
  `-- Contenus de démonstration, générés par scripts/make-seed.mjs. À exécuter après schema.sql.\n\n${sql.join('\n\n')}\n`,
);
