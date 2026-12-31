import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, UserRound } from 'lucide-react';

import { AuthLayout } from '../components/AuthLayout';
import { AuthCard } from '../components/AuthCard';
import { PasswordInput } from '../components/PasswordInput';

import { InputField } from '@/components/common/inputfield';
import { AppButton } from '@/components/common/appbutton';

export function SignUpPage() {
  const navigate = useNavigate();

  const [fullname, setFullname] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    if (
      !fullname.trim() ||
      !email.trim() ||
      !password ||
      !confirmPassword
    ) {
      setError('Veuillez remplir tous les champs.');
      return;
    }

    if (password.length < 8) {
      setError('Le mot de passe doit contenir au moins 8 caractères.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Les deux mots de passe ne correspondent pas.');
      return;
    }

    // Simulation d'inscription : aucun compte n'est enregistré.
    navigate('/auth/sign-in', { replace: true });
  };

  return (
    <AuthLayout>
      <AuthCard
        title="Créer un compte"
        subtitle="Créez votre espace de gestion UTSS"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/30 dark:text-red-300">
              {error}
            </div>
          )}

          <InputField
            id="signup-fullname"
            label="Nom complet"
            value={fullname}
            onChange={(event) => setFullname(event.target.value)}
            placeholder="Saisissez votre nom complet"
            icon={<UserRound />}
            required
          />

          <InputField
            id="signup-email"
            label="Email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Saisissez votre adresse email"
            icon={<Mail />}
            required
          />

          <PasswordInput
            id="signup-password"
            label="Mot de passe"
            value={password}
            onChange={setPassword}
          />

          <PasswordInput
            id="signup-confirm-password"
            label="Confirmer le mot de passe"
            value={confirmPassword}
            onChange={setConfirmPassword}
          />

          <AppButton
            type="submit"
            label="Créer mon compte"
            variant="primary"
            size="md"
            fullWidth
          />
        </form>

        <p className="mt-5 text-center text-sm text-[#66736B] dark:text-gray-400">
          Vous avez déjà un compte ?{' '}
          <AppButton
  to="/auth/sign-in"
  label="Se connecter"
  variant="link"
  size="sm"
/>
        </p>
      </AuthCard>
    </AuthLayout>
  );
}