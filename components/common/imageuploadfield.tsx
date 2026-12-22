
import { useEffect, useRef, useState } from 'react';
import type { DragEvent, ChangeEvent } from 'react';
import { UserRound, Upload } from 'lucide-react';

import { cn } from '@/lib/utils';

interface ImageUploadFieldProps {
  label?: string;
  description?: string;
  optional?: boolean;
  accept?: string;
  maxSizeMB?: number;
  onFileChange?: (file: File | null) => void;
  className?: string;
  disabled?: boolean;
}

export function ImageUploadField({
  label = 'Votre photo',
  description = 'JPG, PNG ou WebP, 5 Mo au plus. Vous la recadrez en carré ici ; la plateforme l’optimise automatiquement.',
  optional = true,
  accept = 'image/jpeg,image/png,image/webp',
  maxSizeMB = 5,
  onFileChange,
  className,
  disabled = false,
}: ImageUploadFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!file) {
      setPreview(null);
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    setPreview(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [file]);

  const handleFile = (selectedFile: File | undefined) => {
    if (!selectedFile || disabled) return;

    setError('');

    const allowedTypes = accept.split(',');

    if (!allowedTypes.includes(selectedFile.type)) {
      setError('Format non accepté. Choisissez une image JPG, PNG ou WebP.');
      return;
    }

    if (selectedFile.size > maxSizeMB * 1024 * 1024) {
      setError(`La taille de l’image ne doit pas dépasser ${maxSizeMB} Mo.`);
      return;
    }

    setFile(selectedFile);
    onFileChange?.(selectedFile);
  };

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    handleFile(event.target.files?.[0]);
    event.target.value = '';
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    handleFile(event.dataTransfer.files?.[0]);
  };

  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    if (!disabled) setIsDragging(true);
  };

  const handleRemove = () => {
    setFile(null);
    setError('');
    onFileChange?.(null);
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      className={cn(
        'flex w-full min-w-0 flex-col gap-4 sm:flex-row sm:items-center',
        'rounded-2xl border border-dashed p-4 sm:p-5',
        'transition-colors duration-200',
        isDragging
          ? 'border-[#29346F] bg-[#EAF1FA]'
          : 'border-[#C8CED9] bg-white dark:border-gray-600 dark:bg-[#1F2937]',
        disabled && 'cursor-not-allowed opacity-60',
        className,
      )}
    >
      {/* IMAGE PREVIEW */}
      <div className="flex shrink-0 items-center justify-center">
        <div
          className={cn(
            'flex size-24 items-center justify-center',
            'overflow-hidden rounded-full',
            'bg-[#EEF3FA] dark:bg-gray-700',
          )}
        >
          {preview ? (
            <img
              src={preview}
              alt="Aperçu de la photo"
              className="size-full object-cover"
            />
          ) : (
            <UserRound
              size={38}
              strokeWidth={1.7}
              className="text-[#52617D] dark:text-gray-300"
            />
          )}
        </div>
      </div>

      {/* UPLOAD INFORMATION */}
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-xl sm:text-2xl font-bold text-[#293B70] dark:text-white">
            {label}
          </h3>

          {optional && (
            <span className="rounded-full bg-[#F0F3FA] px-3 py-1.5 text-sm sm:text-base font-semibold text-[#64748B] dark:bg-gray-700 dark:text-gray-300">
              Facultatif
            </span>
          )}
        </div>

        <p className="text-lg sm:text-xl font-medium leading-relaxed text-[#64748B] dark:text-gray-400">
          {description}
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <input
            ref={inputRef}
            type="file"
            accept={accept}
            onChange={handleInputChange}
            disabled={disabled}
            className="hidden"
          />

          <button
            type="button"
            disabled={disabled}
            onClick={() => inputRef.current?.click()}
            className={cn(
              'inline-flex min-h-11 items-center justify-center gap-2',
              'rounded-lg border border-[#C8CED9] bg-white',
              'px-5 py-3 text-base sm:text-lg font-bold',
              'text-[#52617D] transition-colors',
              'hover:bg-[#F0F3FA] hover:border-[#AAB4C5]',
              'dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200',
              'dark:hover:bg-gray-700',
            )}
          >
            <Upload size={18} />
            {file ? 'Changer l’image' : 'Choisir une image'}
          </button>

          <span className="text-base sm:text-lg font-semibold text-[#64748B] dark:text-gray-400">
            ou glissez-la ici
          </span>

          {file && (
            <button
              type="button"
              onClick={handleRemove}
              disabled={disabled}
              className="text-base sm:text-lg font-bold text-red-600 hover:underline"
            >
              Supprimer
            </button>
          )}
        </div>

        {error && (
          <p role="alert" className="text-base sm:text-lg font-semibold text-red-600">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
