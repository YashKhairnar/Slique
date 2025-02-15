'use client';
import { useState } from "react";
import { FaUser, FaCalendarAlt, FaClock, FaCheck, FaTimes } from "react-icons/fa";

// Sample Data (Replace with API data)
const invitationsData = [
  { id: 1, name: "Model A", date: "2025-02-14", status: "Pending" },
  { id: 2, name: "Model B", date: "2025-02-10", status: "Accepted" },
  { id: 3, name: "Model C", date: "2025-02-08", status: "Declined" },
  { id: 4, name: "Model D", date: "2025-02-05", status: "Pending" },
];

// Status Colors
const statusColors = {
  Pending: "text-yellow-600 bg-yellow-100",
  Accepted: "text-green-600 bg-green-100",
  Declined: "text-red-600 bg-red-100",
};

// Main Component
export default function InvitationsList() {
  const [filter, setFilter] = useState("All");

  const filteredInvitations = filter === "All"
    ? invitationsData
    : invitationsData.filter((inv) => inv.status === filter);

  return (
    <div className="mx-auto p-6 bg-white rounded-lg w-full">
      <h2 className="text-2xl font-bold mb-4">Invitations Sent</h2>
      {/* Filter Buttons */}
      <div className="flex gap-2 mb-4">
        {["All", "Pending", "Accepted", "Declined"].map((status) => (
          <button
            key={status}
            className={`px-4 py-2 text-sm font-medium rounded-lg ${
              filter === status ? "bg-black text-white" : "bg-gray-200 hover:bg-gray-300"
            }`}
            onClick={() => setFilter(status)}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Invitations List */}
      <div className="space-y-4">
        {filteredInvitations.length > 0 ? (
          filteredInvitations.map((inv) => (
            <div
              key={inv.id}
              className="flex items-center justify-between p-4 border border-gray-300 rounded-lg shadow-sm"
            >
              <div>
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <FaUser className="text-blue-500" /> {inv.name}
                </h3>
                <p className="text-gray-600 flex items-center gap-2">
                  <FaCalendarAlt className="text-gray-500" /> {inv.date}
                </p>
              </div>
              <span
                className={`px-3 py-1 text-sm font-medium rounded-lg ${statusColors[inv.status]}`}
              >
                {inv.status}
              </span>
            </div>
          ))
        ) : (
          <p className="text-gray-500">No invitations found.</p>
        )}
      </div>
    </div>
  );
}
