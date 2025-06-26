import { NextRequest, NextResponse } from "next/server";
import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { auth } from '@/app/auth';

const s3Client = new S3Client({
    region: process.env.NEXT_PUBLIC_AWS_S3_REGION,
    credentials: {
        accessKeyId: process.env.NEXT_PUBLIC_AWS_S3_ACCESS_KEY_ID,
        secretAccessKey: process.env.NEXT_PUBLIC_AWS_S3_SECRET_ACCESS_KEY
    }
});

export async function POST(request: NextRequest) {
    const session = await auth();
    const userId = session?.user?.id

    try {
        const formData = await request.formData();
        
        // Get files from FormData
        const mainImage = formData.get('mainImage') as File | null;
        const detailedImages = formData.getAll('detailedImages') as File[];
        const videos = formData.getAll('videos') as File[];

        // Validation
        if (!mainImage) {
            return NextResponse.json({ error: "Main image is required" }, { status: 400 });
        }
        if (detailedImages.length === 0) {
            return NextResponse.json({ error: "Detailed images are required" }, { status: 400 });
        }

        console.log("Processing files:", {
            mainImage: mainImage?.name,
            detailedImages: detailedImages.map(f => f.name),
            videos: videos.map(f => f.name)
        });

        // Upload main image
        const mainImageUrl = await uploadFileToS3(
            await mainImage.arrayBuffer(),
            `model/${userId}/main/${mainImage.name}`,
            mainImage.type
        );

        // Upload detailed images
        const detailedImagePromises = detailedImages.map(async (file) => {
            const buffer = await file.arrayBuffer();
            return uploadFileToS3(
                buffer,
                `model/${userId}/detailed/${file.name}`,
                file.type
            );
        });

        // Upload videos (if any)
        const videoPromises = videos.map(async (file) => {
            const buffer = await file.arrayBuffer();
            return uploadFileToS3(
                buffer,
                `model/${userId}/videos/${file.name}`,
                file.type
            );
        });

        // Wait for all uploads to complete
        const [detailedImageUrls, videoUrls] = await Promise.all([
            Promise.all(detailedImagePromises),
            Promise.all(videoPromises)
        ]);

        console.log("Upload complete:", {
            mainImage: mainImageUrl,
            detailedImages: detailedImageUrls.length,
            videos: videoUrls.length
        });

        // Return all URLs
        return NextResponse.json({
            success: true,
            urls: {
                mainImage: mainImageUrl,
                detailedImages: detailedImageUrls,
                videos: videoUrls
            }
        });

    } catch (error) {
        console.error('Upload error:', error);
        return NextResponse.json({ 
            error: "File upload failed", 
            details: error instanceof Error ? error.message : 'Unknown error' 
        }, { status: 500 });
    }
}

async function uploadFileToS3(
    fileBuffer: ArrayBuffer,
    filename: string,
    contentType: string
): Promise<string> {
    // Generate a unique key for the file
    const key = `${filename}-${Date.now()}`;

    const params = {
        Bucket: process.env.NEXT_PUBLIC_AWS_S3_BUCKET_NAME!,
        Key: key,
        Body: Buffer.from(fileBuffer),
        ContentType: contentType
    };

    try {
        const command = new PutObjectCommand(params);
        await s3Client.send(command);

        // Return the public URL of the uploaded file
        return `https://${params.Bucket}.s3.${process.env.NEXT_PUBLIC_AWS_S3_REGION}.amazonaws.com/${params.Key}`;
    } catch (error) {
        console.error(`Error uploading file ${filename}:`, error);
        throw new Error(`Failed to upload ${filename}`);
    }
}

// Add type safety
interface S3UploadResult {
    success: boolean;
    urls: {
        mainImage: string;
        detailedImages: string[];
        videos: string[];
    };
}