import { useState, type FormEvent } from 'react';
import { Mail } from 'lucide-react';

import { AuthLayout } from '../components/AuthLayout';
import { AuthCard } from '../components/AuthCard';

import { InputField } from '@/components/common/inputfield';
import { AppButton } from '@/components/common/appbutton';

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    if (!email.trim()) {
      setError('Veuillez saisir votre adresse email.');
      return;
    }

    // Simulation : aucun email n'est réellement envoyé.
    setSubmitted(true);
  };

  return (
    <AuthLayout>
      <AuthCard
        title="Mot de passe oublié"
        subtitle="Saisissez votre email pour réinitialiser votre mot de passe."
      >
        {submitted ? (
          <div className="space-y-4">
            <div className="rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-800 dark:border-green-900 dark:bg-green-950/30 dark:text-green-300">
              Demande enregistrée. Dans une application connectée à un serveur,
              un lien de réinitialisation serait envoyé à votre adresse email.
            </div>

            <AppButton
              to="/auth/sign-in"
              label="Retour à la connexion"
              variant="primary"
              fullWidth
            />
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <p className="text-sm text-red-600 dark:text-red-400">
                {error}
              </p>
            )}

            <InputField
              id="forgot-email"
              label="Email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Saisissez votre adresse email"
              icon={<Mail />}
              required
            />

            <AppButton
              type="submit"
              label="Envoyer le lien"
              variant="primary"
              fullWidth
            />
          </form>
        )}
      </AuthCard>
    </AuthLayout>
  );
}