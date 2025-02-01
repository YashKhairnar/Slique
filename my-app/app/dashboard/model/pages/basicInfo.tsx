import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"

import { Input } from "@/components/ui/input"
import { Search, MoreVertical } from 'lucide-react'


export function BasicInfo() {
  const fields = [
    { label: "Name", value: "John smith" },
    { label: "Phone No", value: "+91 5678747739" },
    { label: "Email", value: "whatever@gmail.com" },
    { label: "Instagram", value: "@whate_ever" },
    { label: "Kakao ID", value: "+91 5678747739" },
  ];

  return (
    <div className="rounded-lg p-6">
      <div className="flex gap-12">
        <div className="relative group gap -4">
          <Avatar className="h-16 w-16 rounded-full border-2 border-white shadow-sm">
            <AvatarImage src="/placeholder.svg" />
            <AvatarFallback className="bg-purple-50 text-purple-600">JS</AvatarFallback>
          </Avatar>
          <div className="mt-2 flex gap-2">
            <Button variant="outline" size="sm" className="text-xs">
              Delete
            </Button>
            <Button size="sm" className="text-xs bg-purple-600 hover:bg-purple-700">
              ✎
            </Button>
          </div>
        </div>

        <div className="flex-grow space-y-6">
          {fields.map((item, index) => (
            <div key={index} className="flex items-center gap-6">
              <label className="text-sm font-medium text-purple-600 w-24">{item.label}</label>
              <div className="flex-grow flex items-center gap-3">
                <Input
                  defaultValue={item.value}
                  className="border-gray-200 h-9 bg-white focus-visible:ring-purple-400 w-full"
                />
                <Button
                  size="sm"
                  className="bg-purple-600 hover:bg-purple-700 text-xs h-9 px-3"
                >
                  ✎
                </Button>
              </div>
            </div>
          ))}
        </div>

        <Button variant="ghost" size="icon" className="text-gray-400 hover:text-gray-600">
          <MoreVertical className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
export default BasicInfo;