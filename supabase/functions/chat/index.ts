// Assistant IA facultatif. Actif seulement si VITE_CHAT_AI=true côté site.
// Secret à définir : supabase secrets set ANTHROPIC_API_KEY=...
// Avant la mise en ligne : ajoutez une limite d'appels par visiteur, car cette fonction est publique et facturée.
import { createClient } from 'npm:@supabase/supabase-js@2';

const cors = {
  'Access-Control-Allow-Origin': Deno.env.get('SITE_URL') ?? '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};
const reply = (body: unknown, status = 200) => Response.json(body, { status, headers: cors });

Deno.serve(async (request) => {
  if (request.method === 'OPTIONS') return new Response('ok', { headers: cors });
  try {
    const { question, lang } = await request.json();
    if (typeof question !== 'string' || !question.trim() || question.length > 500) return reply({ error: 'question' }, 400);
    const language = lang === 'en' ? 'en' : 'fr';

    // Clé publique : l'assistant ne lit que les contenus visibles par tous.
    const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_ANON_KEY')!);
    const [kb, faqs, courses] = await Promise.all([
      db.from('kb').select('question,answer'),
      db.from('faqs').select('question,answer'),
      db.from('courses').select('title,summary,level'),
    ]);
    const context = JSON.stringify({ kb: kb.data, faqs: faqs.data, courses: courses.data });

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-api-key': Deno.env.get('ANTHROPIC_API_KEY')!,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: Deno.env.get('CHAT_MODEL') ?? 'claude-haiku-5-5',
        max_tokens: 400,
        system:
          `Tu es l'assistant d'une plateforme de formation. Réponds en ${language === 'en' ? 'anglais' : 'français'}, ` +
          `en trois phrases maximum, uniquement à partir des informations ci-dessous. ` +
          `Si la réponse n'y figure pas, dis-le et propose la page Contact. N'invente rien.\n\n${context}`,
        messages: [{ role: 'user', content: question }],
      }),
    });
    if (!response.ok) throw new Error(`API ${response.status}`);
    const data = await response.json();
    const answer = data.content?.find((block: { type: string }) => block.type === 'text')?.text;
    return answer ? reply({ answer }) : reply({ error: 'empty' }, 502);
  } catch (error) {
    console.error(error);
    return reply({ error: 'unavailable' }, 500); // le site revient alors aux réponses automatiques
  }
});
