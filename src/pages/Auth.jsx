import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Page } from '../components/layout';
import { Button, Field, Heading } from '../components/ui';
import { safeNext } from '../lib/utils';
import { useLang } from '../context/LangContext';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';
import { errorMessage } from '../lib/errors';
import { DEMO } from '../lib/config';
import { demoLogin } from '../lib/demoApi';
import { useUi } from '../context/UiContext';

export const AuthCard = ({ title, hl, children }) => (
  <Page>
    <div className="mx-auto max-w-xl">
      <Heading as="h1" center a={title} hl={hl} />
      <div className="card mt-9 p-6 sm:p-9">{children}</div>
    </div>
  </Page>
);

export const FormError = ({ children }) =>
  children ? (
    <p role="alert" className="rounded-2xl border border-[var(--err)] px-4 py-3 text-sm text-[var(--err)]">
      {children}
    </p>
  ) : null;

export const useNext = () => {
  const [searchParams] = useSearchParams();
  const next = safeNext(searchParams.get('next'));
  return {
    next,
    q: next ? `?next=${encodeURIComponent(next)}` : '',
  };
};

export function Login() {
  const { L, T } = useLang();
  const { user } = useAuth();
  const { next, q } = useNext();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  return user ? (
    <Navigate to={next ?? (user.role === 'admin' ? '/admin' : '/dashboard')} replace />
  ) : (
    <AuthCard title={L('Bon', 'Welcome')} hl={L('retour', 'back')}>
      <form
        onSubmit={async (event) => {
          event.preventDefault();
          const form = new FormData(event.currentTarget);
          setError('');
          setBusy(true);
          try {
            await api.signIn(String(form.get('email')), String(form.get('password')));
          } catch (error2) {
            setError(T(errorMessage(error2)));
          }
          setBusy(false);
        }}
        className="grid gap-5"
      >
        <Field
          label={L('Adresse e-mail', 'Email address')}
          name="email"
          type="email"
          required
          autoComplete="email"
        />
        <Field
          label={L('Mot de passe', 'Password')}
          name="password"
          type="password"
          required
          autoComplete="current-password"
        />
        <Link to="/forgot-password" className="justify-self-end text-sm text-accent underline">
          {L('Mot de passe oublié ?', 'Forgot password?')}
        </Link>
        <FormError>{error}</FormError>
        <Button type="submit" busy={busy}>
          {L('Se connecter', 'Log in')}
        </Button>
      </form>
      <p className="mt-6 text-center text-muted">
        {L('Pas encore de compte ?', 'No account yet?')}{' '}
        <Link to={`/signup${q}`} className="font-semibold text-accent underline">
          {L('Inscription gratuite', 'Sign up for free')}
        </Link>
      </p>
      {DEMO && (
        <div className="mt-7 rounded-2xl border border-[#f3b95f] p-5">
          <p className="mb-4 text-sm">
            {L(
              'Mode démo : entrez directement avec un compte fictif.',
              'Demo mode: enter directly with a fictional account.',
            )}
          </p>
          <div className="flex flex-wrap gap-3">
            <Button small variant="outline" onClick={() => demoLogin('u-sarah')}>
              {L('Apprenante : Sarah', 'Learner: Sarah')}
            </Button>
            <Button small variant="outline" onClick={() => demoLogin('u-admin')}>
              {L('Administratrice', 'Administrator')}
            </Button>
          </div>
        </div>
      )}
    </AuthCard>
  );
}

export function Signup() {
  const { L, T } = useLang();
  const { user } = useAuth();
  const { next, q } = useNext();
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [confirm, setConfirm] = useState(false);
  return user ? (
    <Navigate to={next ?? (user.role === 'admin' ? '/admin' : '/dashboard')} replace />
  ) : confirm ? (
    <AuthCard title={L('Vérifiez votre', 'Check your')} hl="e-mail">
      <p className="leading-relaxed text-muted">
        {L(
          'Si cette adresse peut être inscrite, un lien de confirmation vient de partir. Ouvrez-le pour activer votre compte.',
          'If this address can be registered, a confirmation link has just been sent. Open it to activate your account.',
        )}
      </p>
      <Button to={`/login${q}`} className="mt-6">
        {L('Aller à la connexion', 'Go to login')}
      </Button>
    </AuthCard>
  ) : (
    <AuthCard title={L('Créez votre compte', 'Create your')} hl={L('gratuit', 'free account')}>
      {DEMO && (
        <p className="mb-6 rounded-2xl border border-[#f3b95f] p-4 text-sm">
          {L(
            'Mode démo : n’utilisez pas un vrai mot de passe. Le compte reste dans ce navigateur.',
            'Demo mode: do not use a real password. The account stays in this browser.',
          )}
        </p>
      )}
      <form
        noValidate
        onSubmit={async (event) => {
          event.preventDefault();
          const form = new FormData(event.currentTarget);
          const value = (e) => String(form.get(e) ?? '');
          const a = {};
          value('last_name').trim() || (a.last_name = L('Indiquez votre nom.', 'Enter your last name.'));
          value('first_name').trim() ||
            (a.first_name = L('Indiquez votre prénom.', 'Enter your first name.'));
          /^\S+@\S+\.\S+$/.test(value('email').trim()) ||
            (a.email = L('Adresse e-mail invalide.', 'Invalid email address.'));
          (value('password').length < 8 ||
            !/\d/.test(value('password')) ||
            !/\p{L}/u.test(value('password'))) &&
            (a.password = L(
              '8 caractères minimum, avec une lettre et un chiffre.',
              'At least 8 characters, with a letter and a number.',
            ));
          value('password') !== value('password2') &&
            (a.password2 = L('Les mots de passe sont différents.', 'Passwords do not match.'));
          form.get('terms') ||
            (a.terms = L('Acceptez les conditions pour continuer.', 'Accept the terms to continue.'));
          setErrors(a);
          if (!Object.keys(a).length) {
            setBusy(true);
            try {
              (
                await api.signUp({
                  first_name: value('first_name').trim(),
                  last_name: value('last_name').trim(),
                  email: value('email').trim(),
                  password: value('password'),
                })
              ).confirm && setConfirm(true);
            } catch (error) {
              setErrors({
                form: T(errorMessage(error)),
              });
            }
            setBusy(false);
          }
        }}
        className="grid gap-5"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            label={L('Nom', 'Last name')}
            name="last_name"
            autoComplete="family-name"
            maxLength={80}
            error={errors.last_name}
          />
          <Field
            label={L('Prénom', 'First name')}
            name="first_name"
            autoComplete="given-name"
            maxLength={80}
            error={errors.first_name}
          />
        </div>
        <Field
          label={L('Adresse e-mail', 'Email address')}
          name="email"
          type="email"
          autoComplete="email"
          error={errors.email}
        />
        <Field
          label={L('Mot de passe', 'Password')}
          name="password"
          type="password"
          autoComplete="new-password"
          error={errors.password}
          hint={L(
            '8 caractères minimum, avec une lettre et un chiffre.',
            'At least 8 characters, with a letter and a number.',
          )}
        />
        <Field
          label={L('Confirmation du mot de passe', 'Confirm password')}
          name="password2"
          type="password"
          autoComplete="new-password"
          error={errors.password2}
        />
        <div>
          <label className="flex items-start gap-3 text-sm">
            <input
              type="checkbox"
              name="terms"
              className="mt-0.5 size-5 accent-[#6630cb]"
              aria-invalid={!!errors.terms}
            />
            <span>
              {L('J’accepte les', 'I accept the')}{' '}
              <Link to="/legal/terms" target="_blank" className="text-accent underline">
                {L('conditions d’utilisation', 'terms of use')}
              </Link>{' '}
              {L('et la', 'and the')}{' '}
              <Link to="/legal/privacy" target="_blank" className="text-accent underline">
                {L('politique de confidentialité', 'privacy policy')}
              </Link>
              .
            </span>
          </label>
          {errors.terms && <p className="mt-1.5 text-sm text-[var(--err)]">{errors.terms}</p>}
        </div>
        <FormError>{errors.form ?? ''}</FormError>
        <Button type="submit" busy={busy}>
          {L('Créer mon compte', 'Create my account')}
        </Button>
      </form>
      <p className="mt-6 text-center text-muted">
        {L('Déjà inscrit ?', 'Already registered?')}{' '}
        <Link to={`/login${q}`} className="font-semibold text-accent underline">
          {L('Se connecter', 'Log in')}
        </Link>
      </p>
    </AuthCard>
  );
}

export function ForgotPassword() {
  const { L, T } = useLang();
  const [error, setError] = useState('');
  const [done, setDone] = useState('');
  const [busy, setBusy] = useState(false);
  return (
    <AuthCard title={L('Mot de passe', 'Forgot your')} hl={L('oublié', 'password')}>
      <form
        onSubmit={async (event) => {
          event.preventDefault();
          const i = String(new FormData(event.currentTarget).get('email'));
          setDone('');
          setError('');
          setBusy(true);
          try {
            await api.requestReset(i);
            setError(
              L(
                'Si un compte existe, un lien de réinitialisation vient d’être envoyé.',
                'If an account exists, a reset link has just been sent.',
              ),
            );
          } catch (error2) {
            setDone(T(errorMessage(error2)));
          }
          setBusy(false);
        }}
        className="grid gap-5"
      >
        <Field
          label={L('Adresse e-mail', 'Email address')}
          name="email"
          type="email"
          required
          autoComplete="email"
        />
        <FormError>{done}</FormError>
        {error && (
          <p role="status" className="text-[var(--ok)]">
            {error}
          </p>
        )}
        <Button type="submit" busy={busy}>
          {L('Recevoir le lien', 'Send the link')}
        </Button>
      </form>
    </AuthCard>
  );
}

export function ResetPassword() {
  const { L, T } = useLang();
  const { user, refresh } = useAuth();
  const { toast } = useUi();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  useEffect(() => {
    refresh();
  }, [refresh]);
  return (
    <AuthCard title={L('Nouveau mot de', 'New')} hl={L('passe', 'password')}>
      {user ? (
        <form
          onSubmit={async (event) => {
            event.preventDefault();
            const r = String(new FormData(event.currentTarget).get('password'));
            if (r.length < 8) {
              return setError(L('8 caractères minimum.', 'At least 8 characters.'));
            }
            try {
              await api.setPassword(r);
              toast(L('Mot de passe modifié.', 'Password changed.'));
              navigate('/dashboard');
            } catch (error2) {
              setError(T(errorMessage(error2)));
            }
          }}
          className="grid gap-5"
        >
          <Field
            label={L('Nouveau mot de passe', 'New password')}
            name="password"
            type="password"
            required
            autoComplete="new-password"
          />
          <FormError>{error}</FormError>
          <Button type="submit">{L('Enregistrer', 'Save')}</Button>
        </form>
      ) : (
        <>
          <p className="mb-6 text-muted">
            {L('Ce lien a expiré ou a déjà été utilisé.', 'This link has expired or was already used.')}
          </p>
          <Button to="/forgot-password">{L('Demander un nouveau lien', 'Request a new link')}</Button>
        </>
      )}
    </AuthCard>
  );
}
