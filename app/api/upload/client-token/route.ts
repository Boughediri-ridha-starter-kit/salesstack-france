import { handleUpload, type HandleUploadBody } from '@vercel/blob/client';

const ALLOWED_MIME_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'application/pdf',
];

export async function POST(request: Request): Promise<Response> {
  const body = (await request.json()) as HandleUploadBody;

  try {
    const jsonResponse = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async (pathname) => {
        return {
          allowedContentTypes: ALLOWED_MIME_TYPES,
          addRandomSuffix: true,
          maximumSizeInBytes: 100 * 1024 * 1024, // 100 Mo max pour les uploads client
        };
      },
      onUploadCompleted: async ({ blob, tokenPayload }) => {
        // Optionnel : logger ou enregistrer en base
        console.log('Upload client terminé:', blob.url);
      },
    });

    return Response.json(jsonResponse);
  } catch (error) {
    return Response.json(
      { error: (error as Error).message },
      { status: 400 }
    );
  }
}
