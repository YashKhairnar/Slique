import React, { useState, ChangeEvent } from "react";
import { Button, Input, Textarea, Checkbox, Select, SelectItem } from "@heroui/react";
import { AiOutlineDelete } from "react-icons/ai";
import { IoArrowDownOutline, IoArrowUpOutline } from "react-icons/io5";
import { OptionsEditModal } from "@/app/UIComponents/ManagerComponents/OptionEditModal";

//phases of a contract
const contractPhases = [
  "Request",
  "Negotiating Terms",
  "Recording Time",
  "Filming",
  "Reference",
  "Negotiate Contract Terms",
  "Contract Review",
  "Drafting the Final Contract",
  "Signature",
  "Down Payment",
  "Issuance of Tax Invoice",
];

//phase status badge
const Badge = ({ status }: { status: string }) => {
  let badgeColor = "bg-gray-100 text-black";
  if (status === "In Progress") {
    badgeColor = "bg-green-400 text-white";
  } else if (status === "Completed") {
    badgeColor = "bg-black text-white";
  }
  return (
    <span className={`px-3 py-1 text-sm font-semibold rounded-full ${badgeColor}`}>
      {status}
    </span>
  );
};

//main component
export default function ContractProcess({ jobId, contractId,confirmedApplicants,setConfirmedApplicants}) {
  const [note, setNote] = useState("");
  const [isComplete, setIsComplete] = useState(false);
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false); // State to manage modal visibility
  const [isOptionEditOpen, setIsOptionEditOpen] = useState(false);
  const [editingPhase, setEditingPhase] = useState<string | null>(null);
  const [phaseData, setPhaseData] = useState(
    contractPhases.reduce((acc, phase) => {
      acc[phase] = { action: "Pending", state: "Pending", contentType: "Descriptive", guidance: "Don't Select", content: "", file: null, options: [] };
      return acc;
    }, {} as Record<string, { action: string; state: string; contentType: string; guidance: string; content: string; file: File | null; options: string[] }>)
  );

  const saveContract = ()=>{
    //save contract steps in db
  }

  //the progress notes
  const handleNoteChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setNote(e.target.value);
  };

  //to toggle into admin model
  const toggleAdminMode = () => {
    setIsAdminMode((prev) => !prev);
  };

  //change the state of a phase in admin mode
  const handleActionChange = (phase: string, action: string) => {
    setPhaseData((prev) => {
      const updatedPhase = { ...prev[phase], action };
      if (action === "Progress") {
        updatedPhase.state = "In Progress";
      } else if (action === "Completion") {
        updatedPhase.state = "Completed";
      } else {
        updatedPhase.state = "Pending";
      }
      return { ...prev, [phase]: updatedPhase };
    });
  };

  //change the type of content in admin mode
  const handleContentTypeChange = (phase: string, contentType: string) => {
    setPhaseData((prev) => ({
      ...prev,
      [phase]: { ...prev[phase], contentType },
    }));
  };

  //
  const handleGuidanceChange = (phase: string, guidance: string) => {
    setPhaseData((prev) => ({
      ...prev,
      [phase]: { ...prev[phase], guidance },
    }));
  };

  const handleFileChange = (phase: string, file: File | null) => {
    setPhaseData((prev) => ({
      ...prev,
      [phase]: { ...prev[phase], file },
    }));
  };

  const handleContentChange = (phase: string, content: string) => {
    setPhaseData((prev) => ({
      ...prev,
      [phase]: { ...prev[phase], content },
    }));
  };

  const handleDelete = (phase: string) => {
    setPhaseData((prev) => {
      const newData = { ...prev };
      delete newData[phase]; // Remove the phase
      return newData;
    });
  };

  const movePhase = (phase: string, direction: "up" | "down") => {
    const phaseList = Object.keys(phaseData);
    const currentIndex = phaseList.indexOf(phase);
    if (direction === "up" && currentIndex > 0) {
      const newPhaseList = [...phaseList];
      [newPhaseList[currentIndex], newPhaseList[currentIndex - 1]] = [newPhaseList[currentIndex - 1], newPhaseList[currentIndex]];
      updatePhaseOrder(newPhaseList);
    } else if (direction === "down" && currentIndex < phaseList.length - 1) {
      const newPhaseList = [...phaseList];
      [newPhaseList[currentIndex], newPhaseList[currentIndex + 1]] = [newPhaseList[currentIndex + 1], newPhaseList[currentIndex]];
      updatePhaseOrder(newPhaseList);
    }
  };

  const updatePhaseOrder = (newOrder: string[]) => {
    const newPhaseData = {} as Record<string, { action: string; state: string; contentType: string; guidance: string; content: string; file: File | null; options: string[] }>;
    newOrder.forEach((phase) => {
      newPhaseData[phase] = phaseData[phase];
    });
    setPhaseData(newPhaseData);
  };

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleComplete = () => {
    setIsModalOpen(false); // Close the modal
  };

  const handleOpenOptionEdit = (phase: string) => {
    setEditingPhase(phase); // Set the phase being edited
    setIsOptionEditOpen(true);
  };

  const handleOptionEditSave = (updatedOptions: string[]) => {
    if (editingPhase) {
      setPhaseData((prev) => ({
        ...prev,
        [editingPhase]: {
          ...prev[editingPhase],
          options: updatedOptions,
        },
      }));
    }
    setIsOptionEditOpen(false); // Close the modal
  };

  return (
    <div className="p-6">
      <div className="mb-6 p-3 bg-purple-100 rounded-lg ">
        <h2 className="text-2xl font-bold mb-4">Contract Process :</h2>
        <div className="flex flex-row space-x-72">
          <div>
            <p className="text-lg font-semibold">Name:</p>
            <p className="text-xl">John Doe</p>
          </div>
          <div>
            <p className="text-lg font-semibold">Age:</p>
            <p className="text-xl">30</p>
          </div>
          <div>
            <p className="text-lg font-semibold">Gender:</p>
            <p className="text-xl">Male</p>
          </div>
        </div>
      </div>
      <div className="text-2xl font-bold mb-4">Progress</div>

      {/* admin mode    */}
      <div className="flex justify-start mb-4">
        <button onClick={toggleAdminMode} className="bg-gray-300 text-black p-2 rounded-lg">
          {isAdminMode ? "Exit Admin Mode" : "Admin Mode"}
        </button>
      </div>
      {isAdminMode && (
        <div className="mt-6 p-4 bg-yellow-200 rounded-lg shadow-md">
          <h3 className="text-xl font-bold mb-2">Admin Mode</h3>
          <p className="text-sm text-gray-700 mb-4">In this mode, you can manage and edit contract steps.</p>
          <button
            className="bg-white text-black hover:bg-gray-100 px-4 py-2 rounded"
            onClick={saveContract}
          >
            Save Contract Details
          </button>
        </div>
      )}

      <div className="mt-6 p-4 overflow-x-auto rounded-lg border border-gray-300 shadow-sm">
        <table className="w-full bg-white table-auto">
          <thead>
            <tr className="bg-white hover:bg-gray-50 border-b">
              <th className="px-4 py-2 text-left text-md font-semibold">Step</th>
              <th className="px-4 py-2 text-left text-md font-semibold">State</th>
              {isAdminMode && <th className="px-4 py-2 text-left text-md font-semibold">Action</th>}
              {isAdminMode && <th className="px-4 py-2 text-left text-md font-semibold">Content Type</th>}
              <th className="px-4 py-2 text-left text-md font-semibold">Content</th>
              <th className="px-4 py-2 text-left text-md font-semibold">Guidance</th>
              {isAdminMode && <th className="px-4 py-2 text-left text-md font-semibold">Guided Settings</th>}
              {isAdminMode && <th className="px-4 py-2 text-left text-md font-semibold">Administration</th>}
            </tr>
          </thead>
          <tbody>
            {Object.keys(phaseData).map((phase, index) => (
              <tr key={index} className="border-b border-gray-200">
                {/* phase */}
                <td className="p-2 text-sm">{phase}</td>
                {/* state */}
                <td className="p-2 text-sm">
                  <Badge status={phaseData[phase].state} />
                </td>
                {/* action */}
                {isAdminMode && (
                  <td className="px-4 py-2 text-sm">
                    <Select
                      defaultValue={phaseData[phase].action}
                      onChange={(e) => handleActionChange(phase, e.target.value)}
                      className="w-[150px]"
                    >
                      <SelectItem value="Pending">Pending</SelectItem>
                      <SelectItem value="Progress">Progress</SelectItem>
                      <SelectItem value="Completion">Completion</SelectItem>
                    </Select>
                  </td>
                )}
                {/* content type */}
                {isAdminMode && (
                  <td className="px-4 py-2 text-sm">
                    <Select
                      defaultValue={phaseData[phase].contentType}
                      onChange={(e) => handleContentTypeChange(phase, e.target.value)}
                      className="w-[150px]"
                    >
                      <SelectItem value="Descriptive">Descriptive</SelectItem>
                      <SelectItem value="File Attachment">File Attachment</SelectItem>
                      <SelectItem value="Single Choice">Single Choice</SelectItem>
                      <SelectItem value="Multiple Choice">Multiple Choice</SelectItem>
                    </Select>
                  </td>
                )}
                {/* content */}
                <td className="px-4 py-2 text-sm">
                  {isAdminMode && phaseData[phase].contentType === "Descriptive" ? (
                    <Input
                      type="text"
                      value={phaseData[phase].content || ""}
                      onChange={(e) => handleContentChange(phase, e.target.value)}
                      className="w-full border rounded p-2"
                      placeholder="Fill in the details"
                    />
                  ) : isAdminMode && phaseData[phase].contentType === "File Attachment" ? (
                    <input
                      type="file"
                      onChange={(e) => handleFileChange(phase, e.target.files?.[0] || null)}
                      className="w-full border-none rounded p-2"
                    />
                  ) : isAdminMode && (phaseData[phase].contentType === "Single Choice" || phaseData[phase].contentType === "Multiple Choice") ? (
                    <button
                      className="bg-blue-500 text-white px-2 py-1 rounded"
                      onClick={() => handleOpenOptionEdit(phase)}
                    >
                      Edit Options
                    </button>
                  ) : (
                    <span>{phaseData[phase].content}</span>
                  )}
                </td>
                <td className="px-4 py-2 text-sm">
                  {phaseData[phase].guidance === "Don't Select" ? "-" : phaseData[phase].guidance}
                </td>
                {isAdminMode && (
                  <td className="px-4 py-2 text-sm">
                    <Select
                      defaultValue="Don't Select"
                      onChange={(e) => handleGuidanceChange(phase, e.target.value)}
                    >
                      <SelectItem value="Don't Select">Don't Select</SelectItem>
                      <SelectItem value="Guest Input">Guest Input</SelectItem>
                      <SelectItem value="Model Input">Model Input</SelectItem>
                      <SelectItem value="Administrator Input">Administrator Input</SelectItem>
                    </Select>
                  </td>
                )}
                {isAdminMode && (
                  <td className="px-4 py-2 text-sm">
                    <div className="flex space-x-2">
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleDelete(phase)}
                      >
                        <AiOutlineDelete className="mr-2" />
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => movePhase(phase, "up")}
                      >
                        <IoArrowUpOutline />
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => movePhase(phase, "down")}
                      >
                        <IoArrowDownOutline />
                      </Button>
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6">
        <label htmlFor="note" className="block text-sm font-medium mb-2">
          Progress notes
        </label>
        <div className="w-full rounded p-2">
          <Textarea
            value={note}
            onChange={handleNoteChange}
            placeholder="Enter a note about the progress of the agreement"
          />
        </div>
      </div>

      <div className="flex items-center mt-4 space-x-2">
        <Checkbox
          id="completion-check"
          checked={isComplete}
          onChange={(e) => setIsComplete(e.target.checked)}
        />
        <label htmlFor="completion-check" className="text-sm">
          All progress and work have been achieved
        </label>
      </div>

      <div className="mt-6">
        <Button
          onClick={() => alert("Contract process completed")}
          disabled={!isComplete}
          className="w-full bg-black text-white p-2 rounded"
        >
          Mark as Complete
        </Button>
      </div>

      {editingPhase && (
        <OptionsEditModal
          isOpen={isOptionEditOpen}
          onClose={() => setIsOptionEditOpen(false)}
          options={phaseData[editingPhase]?.options || []}
          onSave={handleOptionEditSave}
        />
      )}
    </div>
  );
}