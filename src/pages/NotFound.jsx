import { useEffect } from 'react';
import { useLang } from '../context/LangContext';
import { Page } from '../components/layout';
import { Button, EmptyState } from '../components/ui';

export function NotFound() {
  const { L } = useLang();
  useEffect(() => {
    document.title = '404';
  }, []);
  return (
    <Page>
      <EmptyState action={<Button to="/">{L('Retour à l’accueil', 'Back to home')}</Button>}>
        {L(
          'Cette page n’existe pas ou n’est plus disponible.',
          'This page does not exist or is no longer available.',
        )}
      </EmptyState>
    </Page>
  );
}
