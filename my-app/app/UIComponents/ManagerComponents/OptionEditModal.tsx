import { useState } from 'react'

interface OptionsEditModalProps {
  isOpen: boolean
  onClose: () => void
  options: string[]
  onSave: (options: string[]) => void
}

export function OptionsEditModal({ isOpen, onClose, options: initialOptions, onSave }: OptionsEditModalProps) {
  const [options, setOptions] = useState<string[]>(initialOptions)

  const handleOptionChange = (index: number, value: string) => {
    const newOptions = [...options]
    newOptions[index] = value
    setOptions(newOptions)
  }

  const handleAddOption = () => {
    setOptions([...options, ''])
  }

  const handleRemoveOption = (index: number) => {
    const newOptions = options.filter((_, i) => i !== index)
    setOptions(newOptions)
  }

  const handleSave = () => {
    onSave(options.filter(option => option.trim() !== ''))
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50 z-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-md p-6">
        <div className="text-lg font-semibold mb-4">Edit Options</div>
        <div className="grid gap-4">
          {options.map((option, index) => (
            <div key={index} className="flex items-center gap-2">
              <input
                type="text"
                value={option}
                onChange={(e) => handleOptionChange(index, e.target.value)}
                placeholder={`Option ${index + 1}`}
                className="border border-gray-300 rounded-lg px-4 py-2 w-full"
              />
              <button
                onClick={() => handleRemoveOption(index)}
                className="text-red-500 hover:text-red-700"
              >
                ✕
              </button>
            </div>
          ))}
          <button
            onClick={handleAddOption}
            className="border border-gray-300 rounded-lg px-4 py-2 text-blue-500 hover:bg-blue-50"
          >
            Add Option
          </button>
        </div>
        <div className="flex justify-end mt-4">
          <button
            onClick={handleSave}
            className="bg-blue-500 text-white rounded-lg px-6 py-2 hover:bg-blue-600"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  )
}
