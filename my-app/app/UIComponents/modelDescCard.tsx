import Image from "next/image"
import { Building2, MapPin, Calendar, Briefcase } from "lucide-react"
import { Card } from "@/components/ui/card"

export default function JobCards() {
  // Updated data structure for job information
  const jobData = {
    title: "Fashion Model",
    role: "Runway Specialist",
    company: "Elite Model Management",
    location: "Milan, Italy",
    year: "2022 - Present",
  }

  // Create an array of 4 cards
  const cards = Array(4).fill(jobData)

  return (
    <div className="container mx-auto p-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {cards.map((card, index) => (
          <Card key={index} className="bg-white rounded-lg shadow-sm p-5 max-w-md">
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-2">
                <div className="relative w-12 h-12 rounded-full overflow-hidden">
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-FBaTeNCCmOVX2neawGFwhgfiiRgU7v.png"
                    alt="Profile"
                    width={48}
                    height={48}
                    className="object-cover rounded-full"
                  />
                </div>
                <div className="flex items-center text-sm">
                  <div className="h-2 w-2 bg-green-500 rounded-full mr-2"></div>
                  <span className="text-gray-500">Active</span>
                </div>
              </div>
              <div className="w-16 h-16">
                <Image
                  src="/placeholder.svg?height=64&width=64"
                  alt="QR Code"
                  width={64}
                  height={64}
                  className="object-contain"
                />
              </div>
            </div>

            <div className="mt-4 mb-2">
              <div className="font-medium text-lg">{card.title}</div>
            </div>

            <div className="grid grid-cols-2 gap-x-4 gap-y-3 mt-4">
              <div>
                <div className="text-gray-500 text-xs flex items-center">
                  <Briefcase className="w-4 h-4 mr-1" />
                  Role Provided:
                </div>
                <div className="font-medium">{card.role}</div>
              </div>
              <div>
                <div className="text-gray-500 text-xs flex items-center">
                  <Building2 className="w-4 h-4 mr-1" />🏢 Company:
                </div>
                <div className="font-medium">{card.company}</div>
              </div>
              <div>
                <div className="text-gray-500 text-xs flex items-center">
                  <MapPin className="w-4 h-4 mr-1" />📍 Location:
                </div>
                <div className="font-medium">{card.location}</div>
              </div>
              <div>
                <div className="text-gray-500 text-xs flex items-center">
                  <Calendar className="w-4 h-4 mr-1" />📅 Year:
                </div>
                <div className="font-medium">{card.year}</div>
              </div>
            </div>

            <button className="w-full bg-black text-white py-2 rounded-md mt-4 text-sm font-medium">
              View Job Details
            </button>
          </Card>
        ))}
      </div>
    </div>
  )
}

