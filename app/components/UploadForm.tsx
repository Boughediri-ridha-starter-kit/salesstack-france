'use client';

import { useState, type FormEvent } from 'react';
import { upload } from '@vercel/blob/client';

const ALLOWED_MIME_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'application/pdf',
];

const MAX_SERVER_SIZE = 4.5 * 1024 * 1024;
const MAX_CLIENT_SIZE = 100 * 1024 * 1024;

export default function UploadForm() {
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setProgress(0);

    const form = e.currentTarget;
    const fileInput = form.elements.namedItem('file') as HTMLInputElement;
    const file = fileInput.files?.[0];

    if (!file) {
      setError('Aucun fichier sélectionné');
      return;
    }

    if (file.size === 0) {
      setError('Le fichier est vide');
      return;
    }

    if (file.size > MAX_CLIENT_SIZE) {
      setError('Fichier trop volumineux (max 100 Mo)');
      return;
    }

    if (!ALLOWED_MIME_TYPES.includes(file.type)) {
      setError(`Type non autorisé. Acceptés : ${ALLOWED_MIME_TYPES.join(', ')}`);
      return;
    }

    setIsLoading(true);

    try {
      if (file.size <= MAX_SERVER_SIZE) {
        // Upload serveur pour les petits fichiers
        const formData = new FormData();
        formData.append('file', file);

        const res = await fetch('/api/upload', {
          method: 'POST',
          body: formData,
        });

        const data = await res.json();

        if (!res.ok) {
          setError(data.error || 'Erreur lors de l’upload');
          return;
        }

        setSuccess(`Fichier uploadé : ${data.url}`);
      } else {
        // Upload client pour les gros fichiers
        const blob = await upload(file.name, file, {
          access: 'public',
          handleUploadUrl: '/api/upload/client-token',
          onUploadProgress: (progressEvent) => {
            setProgress(Math.round(progressEvent.percentage));
          },
        });

        setSuccess(`Fichier uploadé : ${blob.url}`);
      }

      form.reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur lors de l’upload');
    } finally {
      setIsLoading(false);
      setProgress(0);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        type="file"
        name="file"
        accept={ALLOWED_MIME_TYPES.join(',')}
        required
      />

      {error && <p className="text-red-600 text-sm">{error}</p>}
      {success && <p className="text-green-600 text-sm">{success}</p>}
      {isLoading && progress > 0 && (
        <p className="text-sm text-slate-600">Progression : {progress}%</p>
      )}

      <button
        type="submit"
        disabled={isLoading}
        className="rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-50"
      >
        {isLoading ? 'Upload en cours…' : 'Uploader'}
      </button>
    </form>
  );
}
