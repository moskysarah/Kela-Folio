import { normalize } from './utils';
import { CHAT_AI } from './config';
import { askChat } from './supabaseApi';

export const STOP_WORDS = new Set(
  'le la les un une des de du et ou a au aux en je tu il elle on nous vous ce cette ces est sont es suis ai mon ma mes ton votre vos que qui quoi quel quelle quels quelles comment pour par sur dans avec pas ne se sa son the an of to in on is are do does i you my your what how can and or for it this that with me be'.split(
    ' ',
  ),
);

export const stem = (word) =>
  word.length > 5 ? word.replace(/(ations?|ements?|ing|ees?|es|er|s|e)$/, '') : word.replace(/s$/, '');

export const tokens = (text) =>
  normalize(text)
    .split(/[^a-z0-9]+/)
    .filter((e) => e.length > 1 && !STOP_WORDS.has(e))
    .map(stem);

export const both = (value) => `${value.fr} ${value.en}`;

export async function answerQuestion(question, context) {
  if (CHAT_AI) {
    try {
      return {
        text: await askChat({
          question: question.slice(0, 500),
          lang: context.lang,
        }),
      };
    } catch {}
  }
  return (function (e, t) {
    const items = [...new Set(tokens(e))];
    if (!items.length) {
      return null;
    }
    const handle = (e, t = '') => {
      const r = new Set(tokens(e));
      const i = new Set(tokens(t));
      return items.reduce((e, t) => e + (r.has(t) ? 2 : +!!i.has(t)), 0) / (items.length * 2);
    };
    const handle2 = (e) => e[t.lang].replace(/\u00ad/g, '');
    const a = [
      ...t.kb.map((e) => ({
        n: handle(both(e.question) + ' ' + e.keywords, both(e.answer)),
        a: {
          text: handle2(e.answer),
        },
      })),
      ...t.faqs.map((faq) => ({
        n: handle(both(faq.question), both(faq.answer)),
        a: {
          text: handle2(faq.answer),
        },
      })),
      ...t.courses.map((course) => ({
        n: handle(both(course.title), both(course.summary)) * 0.95,
        a: {
          text: `${handle2(course.title)} : ${handle2(course.summary)}`,
          link: {
            to: `/courses/${course.slug}`,
            label: handle2(course.title),
          },
        },
      })),
      ...t.categories.map((category) => ({
        n: handle(both(category.title), both(category.description)) * 0.97,
        a: {
          text: `${handle2(category.title)} : ${handle2(category.description)}`,
          link: {
            to: `/categories/${category.slug}`,
            label: handle2(category.title),
          },
        },
      })),
    ].sort((e, t) => t.n - e.n);
    return a[0] && a[0].n >= 0.34 ? a[0].a : null;
  })(question, context);
}
