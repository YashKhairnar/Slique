interface ConfirmationModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: (applicant: { id: number; name: string; age: number; gender: string }) => void;
    applicant: { id: number; name: string; age: number; gender: string };
  }
  
  export function ConfirmationModal({ isOpen, onClose, onConfirm, applicant }: ConfirmationModalProps) {
    return (
      <div
        className={`fixed inset-0 bg-gray-600 bg-opacity-50 flex justify-center items-center transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      >
        <div className="bg-white p-6 rounded-lg shadow-lg max-w-lg w-full">
          <div className="text-xl font-semibold mb-4">Final Confirmation</div>
          <div className="space-y-2 mb-4">
            <p>Will you make your final choice on the next applicant?</p>
            <p>Name: {applicant.name}</p>
            <p>Age: {applicant.age}</p>
            <p>Gender: {applicant.gender}</p>
          </div>
          <div className="flex justify-end gap-4">
            <button
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-md text-black hover:bg-gray-100"
            >
              Cancelation
            </button>
            <button
              onClick={() => onConfirm(applicant)}
              className="px-4 py-2 bg-black text-white rounded-md hover:bg-gray-900"
            >
              Confirmation
            </button>
          </div>
        </div>
      </div>
    );
  }
  