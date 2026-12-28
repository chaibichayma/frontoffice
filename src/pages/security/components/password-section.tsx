import { useState } from 'react';
import {
  KeyRound,
  Lock,
  Eye,
  EyeOff,
  Check,
  X,
} from 'lucide-react';

import { WhiteCard } from '../../../components/common/whitecard';
import { InputField } from '../../../components/common/inputfield';
import { AppButton } from '../../../components/common/appbutton';

import { passwordData } from '../data/password.data';

import type { PasswordSectionProps } from '../types/password.types';

export function PasswordSection({
  data = passwordData,
  onSubmit,
}: PasswordSectionProps) {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const requirements = {
    minLength: newPassword.length >= 8,
    number: /\d/.test(newPassword),
    letter: /[a-zA-Z]/.test(newPassword),
    strongLength:
      newPassword.length >= 12 || /[^a-zA-Z0-9]/.test(newPassword),
  };

  const validCount = Object.values(requirements).filter(Boolean).length;

  const strength =
    validCount === 0
      ? '—'
      : validCount <= 2
        ? 'Faible'
        : validCount === 3
          ? 'Moyenne'
          : 'Forte';

  const canSubmit =
    currentPassword.length > 0 &&
    Object.values(requirements).every(Boolean);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!canSubmit) return;

    onSubmit?.({
      currentPassword,
      newPassword,
    });
  };

  return (
    <WhiteCard
      showHeader={false}
      padding="lg"
      contentClassName="!pt-5"
    >
      <form onSubmit={handleSubmit} className="space-y-7">
        {/* HEADER */}
        <div>
          <div className="flex items-center gap-3">
            <KeyRound
              size={26}
              className="text-[#29346F] dark:text-blue-400"
            />

            <h2 className="text-xl sm:text-2xl font-bold text-[#293B70] dark:text-white">
              {data.title}
            </h2>
          </div>

          <p className="mt-2 text-lg sm:text-xl font-medium text-[#64748B] dark:text-gray-400">
            {data.modifiedDate}
          </p>
        </div>

        {/* CURRENT PASSWORD */}
        <InputField
          id="current-password"
          label={data.currentPasswordLabel}
          type="password"
          value={currentPassword}
          onChange={(event) => setCurrentPassword(event.target.value)}
          icon={<Lock size={21} />}
          autoComplete="current-password"
        />

        {/* NEW PASSWORD */}
        <div className="space-y-3">
          <div className="relative">
            <InputField
              id="new-password"
              label={data.newPasswordLabel}
              required
              type={showPassword ? 'text' : 'password'}
              value={newPassword}
              onChange={(event) => setNewPassword(event.target.value)}
              icon={<Lock size={21} />}
              autoComplete="new-password"
              inputClassName="pr-28"
            />

            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-4 top-[43px] z-10 inline-flex items-center gap-2 text-base sm:text-lg font-bold text-[#52617D] hover:text-[#29346F] dark:text-gray-300 dark:hover:text-white"
            >
              {showPassword ? (
                <EyeOff size={20} />
              ) : (
                <Eye size={20} />
              )}

              {showPassword ? data.hideLabel : data.showLabel}
            </button>
          </div>

          {/* PASSWORD STRENGTH */}
          <div className="space-y-2">
            <div className="flex gap-1.5">
              {data.requirements.map((requirement) => (
                <div
                  key={requirement.id}
                  className={`h-2 flex-1 rounded-full transition-colors ${
                    requirements[requirement.id as keyof typeof requirements]
                      ? 'bg-[#258675]'
                      : 'bg-[#E1E6F0] dark:bg-gray-700'
                  }`}
                />
              ))}
            </div>

            <p className="text-lg sm:text-xl font-medium text-[#64748B] dark:text-gray-400">
              {data.strengthLabel} :{' '}
              <span className="font-bold text-[#293B70] dark:text-white">
                {strength}
              </span>
            </p>
          </div>

          {/* REQUIREMENTS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {data.requirements.map((requirement) => {
              const isValid =
                requirements[
                  requirement.id as keyof typeof requirements
                ];

              return (
                <div
                  key={requirement.id}
                  className="flex items-start gap-3 text-base sm:text-lg font-medium"
                >
                  {isValid ? (
                    <Check
                      size={20}
                      className="mt-0.5 shrink-0 text-[#258675]"
                    />
                  ) : (
                    <X
                      size={20}
                      className="mt-0.5 shrink-0 text-[#64748B] dark:text-gray-400"
                    />
                  )}

                  <span
                    className={
                      isValid
                        ? 'text-[#258675] dark:text-emerald-400'
                        : 'text-[#64748B] dark:text-gray-400'
                    }
                  >
                    {requirement.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* SUBMIT */}
        <AppButton
          type="submit"
          variant="primary"
          size="lg"
          icon={<Check size={20} />}
          disabled={!canSubmit}
        >
          {data.buttonLabel}
        </AppButton>
      </form>
    </WhiteCard>
  );
}