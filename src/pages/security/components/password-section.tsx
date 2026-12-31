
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
      title={data.title}
      icon={
        <KeyRound
          size={24}
          className="text-[#29346F] dark:text-blue-400"
        />
      }
      description={data.modifiedDate}
      padding="md"
      headerClassName="!pb-3"
      contentClassName="!pt-0"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* CURRENT PASSWORD */}
        <InputField
          id="current-password"
          label={data.currentPasswordLabel}
          type="password"
          value={currentPassword}
          onChange={(event) => setCurrentPassword(event.target.value)}
          icon={<Lock size={20} />}
          autoComplete="current-password"
        />

        {/* NEW PASSWORD */}
        <div className="space-y-2.5">
          <div className="relative">
            <InputField
              id="new-password"
              label={data.newPasswordLabel}
              required
              type={showPassword ? 'text' : 'password'}
              value={newPassword}
              onChange={(event) => setNewPassword(event.target.value)}
              icon={<Lock size={20} />}
              autoComplete="new-password"
            />

            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="
                absolute right-4 top-[50px] z-10
                inline-flex items-center gap-2
                text-sm font-semibold
                text-[#52617D] hover:text-[#29346F]
                dark:text-gray-300 dark:hover:text-white
                sm:text-base
              "
            >
              {showPassword ? (
                <EyeOff size={19} />
              ) : (
                <Eye size={19} />
              )}
              {showPassword ? data.hideLabel : data.showLabel}
            </button>
          </div>

          {/* PASSWORD STRENGTH */}
          <div className="space-y-1.5">
            <div className="flex gap-1.5">
              {data.requirements.map((requirement) => (
                <div
                  key={requirement.id}
                  className={`h-1.5 flex-1 rounded-full transition-colors ${
                    requirements[requirement.id as keyof typeof requirements]
                      ? 'bg-[#258675]'
                      : 'bg-[#E1E6F0] dark:bg-gray-700'
                  }`}
                />
              ))}
            </div>

            <p className="text-base font-normal text-[#64748B] dark:text-gray-400">
              {data.strengthLabel} :{' '}
              <span className="font-semibold text-[#293B70] dark:text-white">
                {strength}
              </span>
            </p>
          </div>

          {/* REQUIREMENTS */}
          <div className="grid grid-cols-1 gap-x-4 gap-y-2 sm:grid-cols-2">
            {data.requirements.map((requirement) => {
              const isValid =
                requirements[
                  requirement.id as keyof typeof requirements
                ];

              return (
                <div
                  key={requirement.id}
                  className="flex min-w-0 items-start gap-2.5 text-sm font-normal sm:text-base"
                >
                  {isValid ? (
                    <Check
                      size={18}
                      className="mt-0.5 shrink-0 text-[#258675]"
                    />
                  ) : (
                    <X
                      size={18}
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
        <div className="pt-2">
          <AppButton
            type="submit"
            label={data.buttonLabel}
            variant="primary"
            size="lg"
            icon={<Check size={19} />}
            disabled={!canSubmit}
          />
        </div>
      </form>
    </WhiteCard>
  );
}
