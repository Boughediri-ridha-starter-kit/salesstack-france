import { put, type PutBlobResult } from '@vercel/blob';
import { createHash } from 'crypto';

interface UploadError {
  error: string;
  code?: string;
}

interface UploadSuccess {
  url: string;
  pathname: string;
  contentType?: string;
  size: number;
  uploadedAt: Date;
  downloadUrl: string;
  sha256: string;
}

const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'application/pdf',
]);

const MAX_SERVER_SIZE = 4.5 * 1024 * 1024;

async function computeSha256(file: File): Promise<string> {
  const buffer = Buffer.from(await file.arrayBuffer());
  return createHash('sha256').update(buffer).digest('hex');
}

export async function POST(request: Request): Promise<Response> {
  try {
    const contentType = request.headers.get('content-type') || '';
    if (!contentType.includes('multipart/form-data')) {
      return Response.json(
        { error: 'Content-Type invalide', code: 'INVALID_CONTENT_TYPE' } satisfies UploadError,
        { status: 400 }
      );
    }

    const form = await request.formData();
    const file = form.get('file');
    const expectedHash = form.get('sha256') as string | null;

    if (!(file instanceof File)) {
      return Response.json(
        { error: 'Aucun fichier valide fourni', code: 'NO_FILE' } satisfies UploadError,
        { status: 400 }
      );
    }

    if (file.size === 0) {
      return Response.json(
        { error: 'Le fichier est vide', code: 'EMPTY_FILE' } satisfies UploadError,
        { status: 400 }
      );
    }

    if (file.size > MAX_SERVER_SIZE) {
      return Response.json(
        {
          error: 'Fichier trop volumineux pour un upload serveur. Utilisez l’upload client.',
          code: 'FILE_TOO_LARGE_SERVER',
        } satisfies UploadError,
        { status: 413 }
      );
    }

    if (!ALLOWED_MIME_TYPES.has(file.type)) {
      return Response.json(
        { error: 'Type MIME non autorisé', code: 'INVALID_MIME' } satisfies UploadError,
        { status: 400 }
      );
    }

    const sha256 = await computeSha256(file);

    if (expectedHash && expectedHash !== sha256) {
      return Response.json(
        { error: 'Le hash SHA-256 ne correspond pas', code: 'HASH_MISMATCH' } satisfies UploadError,
        { status: 400 }
      );
    }

    const blob: PutBlobResult = await put(file.name, file, {
      access: 'public',
      addRandomSuffix: true,
    });

    const response: UploadSuccess = {
      url: blob.url,
      pathname: blob.pathname,
      contentType: blob.contentType,
      size: blob.size,
      uploadedAt: blob.uploadedAt,
      downloadUrl: blob.downloadUrl,
      sha256,
    };

    return Response.json(response);
  } catch (error) {
    console.error('Erreur upload Blob:', error);
    return Response.json(
      { error: 'Échec de l’upload', code: 'UPLOAD_FAILED' } satisfies UploadError,
      { status: 500 }
    );
  }
}
