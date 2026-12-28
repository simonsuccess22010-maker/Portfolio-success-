import { handleUpload, type HandleUploadBody } from '@vercel/blob/client';
import { NextResponse } from 'next/server';
export async function POST(request: Request) {
  try {
    const body = (await request.json()) as HandleUploadBody;
    const result = await handleUpload({body,request,onBeforeGenerateToken:async (_pathname,clientPayload) => {
      const expected = process.env.PROFILE_UPLOAD_PIN;
      if (!expected || !clientPayload || clientPayload !== expected) throw new Error('Invalid temporary access code.');
      return {allowedContentTypes:['image/jpeg','image/png','image/webp'],maximumSizeInBytes:5*1024*1024,addRandomSuffix:false};
    },onUploadCompleted:async () => {}});
    return NextResponse.json(result);
  } catch(error) {
    return NextResponse.json({error:error instanceof Error?error.message:'Upload failed.'},{status:400});
  }
}