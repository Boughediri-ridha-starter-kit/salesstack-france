'use client';

import { useState, type FormEvent } from 'react';

const ALLOWED_MIME_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'application/pdf',
];

const MAX_SIZE = 4.5 * 1024 * 1024;

export default function UploadForm() {
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSuccess(null);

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

    if (file.size > MAX_SIZE) {
      setError('Fichier trop volumineux (max 4.5 Mo)');
      return;
    }

    if (!ALLOWED_MIME_TYPES.includes(file.type)) {
      setError(`Type non autorisé. Acceptés : ${ALLOWED_MIME_TYPES.join(', ')}`);
      return;
    }

    setIsLoading(true);

    try {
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
      form.reset();
    } catch {
      setError('Erreur réseau');
    } finally {
      setIsLoading(false);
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
