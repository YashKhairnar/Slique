import Navbar from '@/app/UIComponents/navigation/Navbar';
import { useSearchParams } from 'next/navigation';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar } from '@nextui-org/avatar';
import { MoreHorizontal, MapPin, Crown, Star, Heart, Share2, Clock, Calendar } from 'lucide-react';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { SessionProvider } from 'next-auth/react';
import { PrismaClient } from '@prisma/client';
import { formatDistanceToNow, format } from 'date-fns';

const prisma = new PrismaClient();

async function getJobDetails(id) {
    try {
        return await prisma.job.findUnique({
            where: { id: parseInt(id) },
            include: { client: true } // Assuming you have a relationship with a client model
        });
    } catch (error) {
        console.error("Error fetching job details:", error);
        return null;
    }
}

export default function JobDescription() {
    const searchParams = useSearchParams();
    const id = searchParams.get('id');
    const [job, setJob] = useState(null);
    const [isLiked, setIsLiked] = useState(false);

    useEffect(() => {
        async function fetchJobDetails() {
            const jobDetails = await getJobDetails(id);
            setJob(jobDetails);
        }
        if (id) {
            fetchJobDetails();
        }
    }, [id]);

    if (!job) {
        return <div>Loading...</div>;
    }

    return (
        <>
        <SessionProvider>
            <Navbar />
        </SessionProvider>
        <div className="min-h-screen bg-gray-50">
            <div className="container mx-auto px-4 py-8 max-w-6xl">
                <Card>
                    <CardContent className="p-6">
                        <div className="flex justify-between items-start">
                            <div className="flex gap-4">
                                <Avatar className="h-24 w-24" src="/placeholder.svg?height=96&width=96" />
                                <div>
                                    <div className="flex items-center gap-2">
                                        <h1 className="text-2xl font-bold">{job.client.name}</h1>
                                        <Badge variant="secondary" className="bg-blue-100">
                                            <Crown className="w-4 h-4 mr-1" />
                                            Registered Client
                                        </Badge>
                                    </div>
                                    <div className="flex items-center text-gray-500 mt-2">
                                        <MapPin className="w-4 h-4 mr-1" />
                                        {job.client.location} - Posted {formatDistanceToNow(new Date(job.createdAt))} ago
                                    </div>
                                    <div className="flex gap-3 mt-3">
                                        <Badge variant="secondary" className="bg-blue-100">
                                            <Crown className="w-4 h-4 mr-1" />
                                            100% Job Success Rate
                                        </Badge>
                                        <Badge variant="secondary" className="bg-blue-100">
                                            <Star className="w-4 h-4 mr-1" />
                                            Top Rated
                                        </Badge>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <Button variant="ghost" size="icon">
                                    <MoreHorizontal className="w-5 h-5" />
                                </Button>
                                <Button className="px-6 bg-green-600 hover:bg-green-700">Apply</Button>
                                <Button 
                                    variant="outline" 
                                    size="icon"
                                    onClick={() => setIsLiked(!isLiked)}
                                    className={isLiked ? "text-red-500" : ""}
                                >
                                    <Heart className="w-5 h-5" />
                                </Button>
                                <Button variant="ghost" size="icon">
                                    <Share2 className="w-5 h-5" />
                                </Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <div className="grid grid-cols-3 gap-8 mt-8">
                    <div className="space-y-6">
                        <Card>
                            <CardContent className="p-4">
                                <div className="space-y-2 text-sm">
                                    <p><strong>Production:</strong> {job.production}</p>
                                    <p><strong>Project Title:</strong> {job.projectTitle}</p>
                                    <p><strong>Director:</strong> {job.director}</p>
                                    <p><strong>Character Role:</strong> {job.characterRole}</p>
                                    <p><strong>Gender Recruitment:</strong> {job.gender}</p>
                                    <p><strong>Contact Person:</strong> {job.contactPerson}</p>
                                    <p><strong>Application Deadline:</strong> {format(new Date(job.deadline), 'MMMM d, yyyy')}</p>
                                </div>
                            </CardContent>
                        </Card>

                        <div>
                            <h3 className="font-semibold mb-2">Available Working Hours</h3>
                            <div className="space-y-2">
                                <p>As needed - Open for booking</p>
                                <div className="flex items-center text-gray-500">
                                    <Clock className="w-4 h-4 mr-1" />
                                    Response within 24 hours
                                </div>
                            </div>
                        </div>

                        <div>
                            <h3 className="font-semibold mb-2">Application Deadline</h3>
                            <div className="space-y-1">
                                <p>{format(new Date(job.deadline), 'MMMM d, yyyy')}</p>
                            </div>
                        </div>
                    </div>

                    <div className="col-span-2 space-y-8">
                        <div>
                            <div className="flex justify-between items-start mb-6">
                                <h2 className="text-2xl font-bold">Appearance Fee</h2>
                                <div className="text-2xl font-bold">{job.budget.toLocaleString()} Won per session (negotiable)</div>
                            </div>
                            <p className="text-gray-600 mb-4">
                                {job.description}
                            </p>
                            <Button variant="link" className="text-green-600 p-0">Read More</Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        </>
    );
}