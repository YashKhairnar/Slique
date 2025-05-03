import { NextResponse } from 'next/server';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { v4 as uuidv4 } from 'uuid';

// Set correct export config for Next.js App Router
export const dynamic = 'force-dynamic';

export async function POST(request) {
  try {
    console.log("S3 upload API route called");
    
    // Validate environment variables first using NEXT_PUBLIC_ prefix
    if (!process.env.NEXT_PUBLIC_AWS_S3_REGION || 
        !process.env.NEXT_PUBLIC_AWS_S3_ACCESS_KEY_ID || 
        !process.env.NEXT_PUBLIC_AWS_S3_SECRET_ACCESS_KEY || 
        !process.env.NEXT_PUBLIC_AWS_S3_BUCKET_NAME) {
      console.error("Missing AWS environment variables");
      console.error("Available env vars:", Object.keys(process.env).filter(key => key.includes('AWS')));
      return NextResponse.json({ error: "Server configuration error - Missing AWS credentials" }, { status: 500 });
    }
    
    // Initialize S3 client with NEXT_PUBLIC_ prefix variables
    const s3Client = new S3Client({
      region: process.env.NEXT_PUBLIC_AWS_S3_REGION,
      credentials: {
        accessKeyId: process.env.NEXT_PUBLIC_AWS_S3_ACCESS_KEY_ID,
        secretAccessKey: process.env.NEXT_PUBLIC_AWS_S3_SECRET_ACCESS_KEY,
      },
    });

    const formData = await request.formData();
    console.log("Form data received:", [...formData.keys()]);

    // Initialize response URLs
    const urls = {
      mainImage: '',
      detailedImages: [],
      videos: []
    };

    // Process main image
    const mainImage = formData.get('mainImage');
    if (mainImage && mainImage instanceof File && mainImage.size > 0) {
      const imageBuffer = await mainImage.arrayBuffer();
      const imageKey = `uploads/models/images/${uuidv4()}-${mainImage.name.replace(/\s+/g, '-')}`;
      
      try {
        console.log("Uploading main image to S3:", mainImage.name, "size:", mainImage.size);
        await s3Client.send(new PutObjectCommand({
          Bucket: process.env.NEXT_PUBLIC_AWS_S3_BUCKET_NAME,
          Key: imageKey,
          Body: Buffer.from(imageBuffer),
          ContentType: mainImage.type,
        }));
        
        urls.mainImage = `https://${process.env.NEXT_PUBLIC_AWS_S3_BUCKET_NAME}.s3.${process.env.NEXT_PUBLIC_AWS_S3_REGION}.amazonaws.com/${imageKey}`;
        console.log("Main image uploaded successfully:", urls.mainImage);
      } catch (error) {
        console.error("Error uploading main image to S3:", error);
        return NextResponse.json({ 
          error: "Failed to upload main image", 
          details: error.message 
        }, { status: 500 });
      }
    }

    // Process detailed images
    const detailedImages = formData.getAll('detailedImages');
    console.log(`Processing ${detailedImages.length} detailed images`);
    
    for (const image of detailedImages) {
      if (image instanceof File && image.size > 0) {
        const imageBuffer = await image.arrayBuffer();
        const imageKey = `uploads/models/detailed/${uuidv4()}-${image.name.replace(/\s+/g, '-')}`;
        
        try {
          console.log("Uploading detailed image to S3:", image.name);
          await s3Client.send(new PutObjectCommand({
            Bucket: process.env.NEXT_PUBLIC_AWS_S3_BUCKET_NAME,
            Key: imageKey,
            Body: Buffer.from(imageBuffer),
            ContentType: image.type,
          }));
          
          urls.detailedImages.push(`https://${process.env.NEXT_PUBLIC_AWS_S3_BUCKET_NAME}.s3.${process.env.NEXT_PUBLIC_AWS_S3_REGION}.amazonaws.com/${imageKey}`);
          console.log("Detailed image uploaded successfully");
        } catch (error) {
          console.error("Error uploading detailed image:", error);
          // Continue with other images rather than failing completely
        }
      }
    }

    // Process videos
    const videos = formData.getAll('videos');
    console.log(`Processing ${videos.length} videos`);
    
    for (const video of videos) {
      if (video instanceof File && video.size > 0) {
        const videoBuffer = await video.arrayBuffer();
        const videoKey = `uploads/models/videos/${uuidv4()}-${video.name.replace(/\s+/g, '-')}`;
        
        try {
          console.log("Uploading video to S3:", video.name);
          await s3Client.send(new PutObjectCommand({
            Bucket: process.env.NEXT_PUBLIC_AWS_S3_BUCKET_NAME,
            Key: videoKey,
            Body: Buffer.from(videoBuffer),
            ContentType: video.type,
          }));
          
          urls.videos.push(`https://${process.env.NEXT_PUBLIC_AWS_S3_BUCKET_NAME}.s3.${process.env.NEXT_PUBLIC_AWS_S3_REGION}.amazonaws.com/${videoKey}`);
          console.log("Video uploaded successfully");
        } catch (error) {
          console.error("Error uploading video:", error);
          // Continue with other videos rather than failing completely
        }
      }
    }

    return NextResponse.json({ 
      success: true, 
      message: 'Files uploaded successfully', 
      urls 
    });
    
  } catch (error) {
    console.error('S3 upload error:', error);
    return NextResponse.json({ 
      error: error.message || 'Failed to process upload',
      stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
    }, { status: 500 });
  }
}
