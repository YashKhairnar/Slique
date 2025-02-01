'use client'
import Navbar from "@/app/UIComponents/navigation/Navbar"
import {Card, CardHeader, CardBody, CardFooter} from "@heroui/card";
import { Avatar } from "@nextui-org/avatar"
import { MoreHorizontal, MapPin, Crown, Star, Heart, Share2, Clock } from 'lucide-react'
import { useState } from "react"
import Link from "next/link"
import { SessionProvider } from "next-auth/react";

export default function JobDescription() {
    const [isLiked, setIsLiked] = useState(false)
    
    return (
        <>
        <SessionProvider>
          <Navbar/>
        </SessionProvider>
        <div className="min-h-screen bg-gray-50">
            <div className="container mx-auto px-4 py-8 max-w-6xl">
                <Card>
                    <CardBody className="p-6">
                        <div className="flex justify-between items-start">
                            <div className="flex gap-4">
                                <Avatar className="h-24 w-24" src="/placeholder.svg?height=96&width=96" />
                                <div>
                                    <div className="flex items-center gap-2">
                                        <h1 className="text-2xl font-bold">Hong Gildong</h1>
                                    </div>
                                    <div className="flex items-center text-gray-500 mt-2">
                                        <MapPin className="w-4 h-4 mr-1" />
                                        Seoul, South Korea - Current time 17:22
                                    </div>
                                    <div className="flex gap-3 mt-3">
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <button className="p-2 rounded-md hover:bg-gray-100 transition-colors">
                                    <MoreHorizontal className="w-5 h-5" />
                                </button>
                                <button className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded-md transition-colors">
                                    Apply
                                </button>
                                <button 
                                    onClick={() => setIsLiked(!isLiked)}
                                    className={`p-2 border rounded-md hover:bg-gray-100 transition-colors ${
                                        isLiked ? "text-red-500" : ""
                                    }`}
                                >
                                    <Heart className="w-5 h-5" />
                                </button>
                                <button className="p-2 rounded-md hover:bg-gray-100 transition-colors">
                                    <Share2 className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    </CardBody>
                </Card>

                <div className="grid grid-cols-3 gap-8 mt-8">
                    <div className="space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <div className="text-2xl font-bold">4</div>
                                <div className="text-gray-500">Total Recruits</div>
                            </div>
                            <div>
                                <Link href="/casting/1/applicants" className="block">
                                    <div className="text-2xl font-bold text-purple-600 hover:underline">211</div>
                                    <div className="text-gray-500">Applicants</div>
                                </Link>
                            </div>
                        </div>
                        
                        <div>
                            <h3 className="font-semibold mb-2">Shooting Period</h3>
                            <div className="space-y-1">
                                <p>December 10, 2024</p>
                            </div>
                        </div>
                        
                        <div>
                            <h2 className="text-xl font-semibold mb-4">Shooting Information</h2>
                        </div>

                        <Card>
                            <CardBody className="p-4">
                                <div className="space-y-2 text-sm">
                                    <p><strong>Production:</strong> Blanc</p>
                                    <p><strong>Project Title:</strong> Milk</p>
                                    <p><strong>Director:</strong> TBD</p>
                                    <p><strong>Character Role:</strong> 30s Male and Female</p>
                                    <p><strong>Gender Recruitment:</strong> Male, Female</p>
                                    <p><strong>Contact Person:</strong> Lee Jaejun</p>
                                    <p><strong>Application Deadline:</strong> December 2, 2024</p>
                                </div>
                            </CardBody>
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
                                <p>December 2, 2024</p>
                            </div>
                        </div>
                    </div>

                    <div className="col-span-2 space-y-8">
                        <div>
                            <div className="flex justify-between items-start mb-6">
                                <h2 className="text-2xl font-bold">Appearance Fee</h2>
                                <div className="text-2xl font-bold">₩500,000 ~ ₩1,000,000 per session (negotiable)</div>
                            </div>
                            <p className="text-gray-600 mb-4">
                                With years of experience in acting and modeling, I have worked on various projects. 
                                Through my experience in advertising, dramas, and films, I have built expertise in 
                                multiple fields. I strive to accurately understand the client's requirements and 
                                provide the best results.
                            </p>
                            <button className="text-green-600 hover:underline">Read More</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        </>
    )
}