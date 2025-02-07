import { useState, useEffect } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import  Input  from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface JobPosting {
  id: number
  category: string
  title: string
  producer: string
  projectTitle: string
  role: string
  gender: string
  level: string
  username: string
  date: string
  isActive: boolean
}

interface EditJobPostingModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (updatedPost: JobPosting) => void
  post: JobPosting | null
}

export function EditJobPostingModal({ isOpen, onClose, onSave, post }: EditJobPostingModalProps) {
  const [editedPost, setEditedPost] = useState<JobPosting | null>(null)

  useEffect(() => {
    setEditedPost(post)
  }, [post])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setEditedPost(prev => prev ? { ...prev, [name]: value } : null)
  }

  const handleSave = () => {
    if (editedPost) {
      onSave(editedPost)
      onClose()
    }
  }

  if (!editedPost) return null

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Edit Job Posting</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="title" className="text-right">
              Title
            </Label>
            <Input
              id="title"
              name="title"
              value={editedPost.title}
              onChange={handleInputChange}
              className="col-span-3" placeholder={''}            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="category" className="text-right">
              Category
            </Label>
            <Input
              id="category"
              name="category"
              value={editedPost.category}
              onChange={handleInputChange}
              className="col-span-3" placeholder={''}            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="producer" className="text-right">
              Producer
            </Label>
            <Input
              id="producer"
              name="producer"
              value={editedPost.producer}
              onChange={handleInputChange}
              className="col-span-3" placeholder={''}            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="projectTitle" className="text-right">
              Project Title
            </Label>
            <Input
              id="projectTitle"
              name="projectTitle"
              value={editedPost.projectTitle}
              onChange={handleInputChange}
              className="col-span-3" placeholder={''}            />
          </div>
          {/* Add remaining fields in the same manner */}
        </div>
        <DialogFooter>
          <Button type="submit" onClick={handleSave}>Save</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
