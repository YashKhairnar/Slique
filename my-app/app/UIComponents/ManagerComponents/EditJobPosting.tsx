import { useState, useEffect } from 'react'
// import Modal from ''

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

const EditJobPostingModal: React.FC<EditJobPostingModalProps> = ({ isOpen, onClose, onSave, post }) => {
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
    // <Modal
    //   isOpen={isOpen}
    //   onRequestClose={onClose}
    //   className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white p-8  rounded-lg shadow-lg w-full max-w-md h-auto "
    //   overlayClassName="fixed inset-0 bg-black bg-opacity-50"
    // >
    //   <h2 className="text-2xl font-semibold mb-4">Edit Job Posting</h2>
    //   <div className="space-y-4">
    //     {/* Title Field */}
    //     <div>
    //       <label htmlFor="title" className="block text-sm font-medium text-gray-700">Title</label>
    //       <input
    //         id="title"
    //         name="title"
    //         value={editedPost.title}
    //         onChange={handleInputChange}
    //         className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
    //       />
    //     </div>

    //     {/* Category Field */}
    //     <div>
    //       <label htmlFor="category" className="block text-sm font-medium text-gray-700">Category</label>
    //       <input
    //         id="category"
    //         name="category"
    //         value={editedPost.category}
    //         onChange={handleInputChange}
    //         className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
    //       />
    //     </div>

    //     <div>
    //       <label htmlFor="producer" className="block text-sm font-medium text-gray-700">Making</label>
    //       <input
    //         id="producer"
    //         name="producer"
    //         value={editedPost.producer}
    //         onChange={handleInputChange}
    //         className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
    //       />
    //     </div>

    //     <div>
    //       <label htmlFor="projectTitle" className="block text-sm font-medium text-gray-700">Project Title</label>
    //       <input
    //         id="projectTitle"
    //         name="projectTitle"
    //         value={editedPost.projectTitle}
    //         onChange={handleInputChange}
    //         className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
    //       />
    //     </div>
    //   </div>
    //   <div className="flex justify-end space-x-4 mt-6">
    //     <button
    //       onClick={onClose}
    //       className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600"
    //     >
    //       Close
    //     </button>
    //     <button
    //       onClick={handleSave}
    //       className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
    //     >
    //       Save
    //     </button>
    //   </div>
    // </Modal>
    <div>Hello</div>
  )
}

export default EditJobPostingModal
