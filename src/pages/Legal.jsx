import { useParams } from 'react-router-dom';
import { useLang } from '../context/LangContext';
import { useContent } from '../context/ContentContext';
import { Page } from '../components/layout';
import { RichText } from '../components/ui';
import { NotFound } from './NotFound';

export function Legal() {
  const { doc } = useParams();
  const { L, T } = useLang();
  const { site } = useContent();
  const heading = {
    notice: L('Mentions légales', 'Legal Notice'),
    privacy: L('Politique de confidentialité', 'Privacy Policy'),
    terms: L('Conditions d’utilisation', 'Terms and Conditions'),
  }[doc];
  return heading ? (
    <Page>
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-8 text-4xl">{heading}</h1>
        <RichText>{T(site.legal[doc])}</RichText>
      </div>
    </Page>
  ) : (
    <NotFound />
  );
}
