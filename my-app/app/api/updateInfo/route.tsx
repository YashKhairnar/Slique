import { NextRequest } from 'next/server';
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { auth } from '@/app/auth';
import { v4 as uuidv4 } from 'uuid';
import { prisma } from "@/lib/prisma";

// Create an S3 client
const s3Client = new S3Client({
  region: process.env.AWS_REGION || 'ap-southeast-2',
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID || '',
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || '',
  }
});

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    const userId = session?.user?.id;
    
    if (!userId) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 });
    }
    
    // Check if the user exists and is a client
    const client = await prisma.client.findUnique({
      where: { userId }
    });
    
    if (!client) {
      return new Response(JSON.stringify({ error: "Client not found" }), { status: 404 });
    }
    
    // Parse form data from the request
    const formData = await req.formData();
    const file = formData.get('file');
    
    if (!file || !(file instanceof File)) {
      return new Response(JSON.stringify({ error: "No file provided" }), { status: 400 });
    }
    
    // Check file size (limit to 5MB)
    if (file.size > 5 * 1024 * 1024) {
      return new Response(JSON.stringify({ error: "File too large, maximum size is 5MB" }), { status: 400 });
    }
    
    // Check file type (allow only PDFs, images)
    const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/gif'];
    if (!allowedTypes.includes(file.type)) {
      return new Response(JSON.stringify({ error: "Invalid file type. Only PDFs and images are allowed." }), { status: 400 });
    }
    
    // Create a unique file name
    const fileExtension = file.name.split('.').pop();
    const fileName = `certificates/${userId}/${uuidv4()}.${fileExtension}`;
    
    // Convert file to buffer
    const fileBuffer = await file.arrayBuffer();
    
    // Upload to S3
    try {
      await s3Client.send(
        new PutObjectCommand({
          Bucket: process.env.AWS_S3_BUCKET || 'gluck-uploads',
          Key: fileName,
          Body: Buffer.from(fileBuffer),
          ContentType: file.type,
        })
      );
      
      // Generate the file URL
      const fileUrl = `https://${process.env.AWS_S3_BUCKET}.s3.${process.env.AWS_REGION}.amazonaws.com/${fileName}`;
      
      return new Response(JSON.stringify({ 
        message: "File uploaded successfully",
        fileUrl: fileUrl
      }), { status: 200 });
      
    } catch (s3Error) {
      console.error("Error uploading to S3:", s3Error);
      return new Response(JSON.stringify({ error: "Failed to upload file to storage" }), { status: 500 });
    }
    
  } catch (error) {
    console.error("Error handling file upload:", error);
    return new Response(JSON.stringify({ error: "Failed to process file upload" }), { status: 500 });
  }
}
