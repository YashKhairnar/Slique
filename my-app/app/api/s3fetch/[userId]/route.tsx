// app/api/s3fetch/[userId]/route.ts
import {  NextRequest, NextResponse } from 'next/server';
import { S3Client, ListObjectsV2Command } from '@aws-sdk/client-s3';

const s3Client = new S3Client({
    region: process.env.NEXT_PUBLIC_AWS_S3_REGION!,
    credentials: {
        accessKeyId: process.env.NEXT_PUBLIC_AWS_S3_ACCESS_KEY_ID!,
        secretAccessKey: process.env.NEXT_PUBLIC_AWS_S3_SECRET_ACCESS_KEY!
    }
});

export  async function GET(
    request:NextRequest,
    { params }: { params: Promise<{userId : string}>  }
) {
    const {userId} =  await params
    
    try {
        
        const command = new ListObjectsV2Command({
            Bucket: process.env.NEXT_PUBLIC_AWS_S3_BUCKET_NAME,
            Prefix: `model/${userId}/`
        });

        const response = await s3Client.send(command);
        // console.log(response)
        
        if (!response.Contents || response.Contents.length === 0) {
            return NextResponse.json({ 
                success: true, 
                mainImage: null, 
                detailedImages: [] 
            });
        }
        
        const images = response.Contents
            .map(item => ({
                key: item.Key,
                url: `https://${process.env.NEXT_PUBLIC_AWS_S3_BUCKET_NAME}.s3.${process.env.NEXT_PUBLIC_AWS_S3_REGION}.amazonaws.com/${item.Key}`
            })) || [];

        //console.log(images)

        return NextResponse.json({
            mainImage: images.filter(img => img.key?.includes('main')),
            detailedImages: images.filter(img=>img.key?.includes('detailed')),
        });

    } catch (error) {
        console.error('Error fetching S3 images:', error);
        return NextResponse.json(
            { error: 'Failed to fetch images' },
            { status: 500 }
        );
    }
}