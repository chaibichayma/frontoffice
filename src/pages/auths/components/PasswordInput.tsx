import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { InputField } from '@/components/common/inputfield';

interface PasswordInputProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

export function PasswordInput({
  id,
  label,
  value,
  onChange,
  error,
}: PasswordInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative">
      <InputField
        id={id}
        label={label}
        type={visible ? 'text' : 'password'}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Saisissez votre mot de passe"
        required
        error={error}
      />

      <button
        type="button"
        onClick={() => setVisible((current) => !current)}
        className="absolute bottom-[13px] right-4 text-[#7B857E] hover:text-[#285B43]"
        aria-label={
          visible ? 'Masquer le mot de passe' : 'Afficher le mot de passe'
        }
      >
        {visible ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    </div>
  );
}