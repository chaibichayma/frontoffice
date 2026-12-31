import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail } from 'lucide-react';

import { AuthLayout } from '../components/AuthLayout';
import { AuthCard } from '../components/AuthCard';
import { PasswordInput } from '../components/PasswordInput';

import { InputField } from '@/components/common/inputfield';
import { AppButton } from '@/components/common/appbutton';

export function SignInPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
  event.preventDefault();
  setError('');

  if (!email.trim() || !password.trim()) {
    setError('Veuillez remplir tous les champs.');
    return;
  }

  // Redirection vers la page d'accueil.
  navigate('/', { replace: true });
};
  return (
    <AuthLayout>
      <AuthCard
        title="Connexion"
        subtitle="Accédez à votre espace de gestion UTSS"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/30 dark:text-red-300">
              {error}
            </div>
          )}

          <InputField
            id="signin-email"
            label="Identifiant / Email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Saisissez votre adresse email"
            icon={<Mail />}
            required
          />

          <PasswordInput
            id="signin-password"
            label="Mot de passe"
            value={password}
            onChange={setPassword}
          />

          <div className="flex justify-end">
            <AppButton
              to="/auth/forgot-password"
              label="Mot de passe oublié ?"
              variant="link"
              size="sm"
            />
          </div>

          <AppButton
            type="submit"
            label="Se connecter"
            variant="primary"
            size="md"
            fullWidth
          />
        </form>

        <div className="mt-5 text-center text-sm text-[#66736B] dark:text-gray-400">
          Vous n'avez pas de compte ?{' '}
          <AppButton
  to="/auth/sign-up"
  label="Créer un compte"
  variant="link"
  size="sm"
/>
        </div>
      </AuthCard>
    </AuthLayout>
  );
}