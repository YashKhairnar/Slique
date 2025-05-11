'use client'
import { useSession } from 'next-auth/react';
import React, { useEffect, useState } from 'react';

const InvitationCard = ({ invite }) => {
  const handleAccept = async () => {
    try {
      const res = await fetch('/api/InviteAction', {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'Accepted', id: invite.id, modelId : invite.modelId, clientId : invite.clientId})
      });
      if (res.ok) {
        console.log("Invite accepted");
      } else {
        const errorData = await res.json();
        console.error("Failed to accept invite:", errorData.message);
      }
    } catch (error) {
      console.error("Error accepting invite:", error);
    } 
  };

  const handleReject = async () => {
    try {
      const res = await fetch('/api/InviteAction', {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'Rejected', id: invite.id })
      });
      if (res.ok) {
        console.log("Invite rejected");
      } else {
        const errorData = await res.json();
        console.error("Failed to reject invite:", errorData.message);
      }
    } catch (error) {
      console.error("Error rejecting invite:", error);
    }
  };

  const handleViewJobInfo = () => {
    // Handle view job info logic
    console.log('Viewing Job Info');
  };

  return (
    <div className="max-w-md mx-auto bg-gray-200 rounded-xl shadow-md overflow-hidden md:max-w-2xl m-2">
      <div className="md:flex">
        <div className="p-8">
          <div className="uppercase tracking-wide text-sm text-indigo-500 font-semibold">Invitation</div>
          <p className="mt-2 text-gray-500">Job Title: {invite.job.title}</p>
          <p className="mt-2 text-gray-500">Client: {invite.client.companyName}</p>
          <p className="mt-2 text-gray-500">Status: {invite.status}</p>
          {invite.status === "Pending" && (
            <div className="mt-4 flex space-x-3">
              <button
                onClick={handleAccept}
                className="px-4 py-2 bg-green-500 text-white text-sm font-medium rounded-md hover:bg-green-600"
              >
                Accept
              </button>
              <button
                onClick={handleReject}
                className="px-4 py-2 bg-red-500 text-white text-sm font-medium rounded-md hover:bg-red-600"
              >
                Reject
              </button>
            </div>
          )}
          <button
            onClick={handleViewJobInfo}
            className="mt-4 px-4 py-2 bg-blue-500 text-white text-sm font-medium rounded-md hover:bg-blue-600"
          >
            View Job Info
          </button>
        </div>
      </div>
    </div>
  );
};

export default function JobInvitations() {
  const [invitations, setInvitations] = useState([]);
  const { data: session } = useSession();
  const modelId = session?.user?.id;

  useEffect(() => {
    const getInvites = async () => {
      if (!modelId) return;
      try {
        const res = await fetch(`/api/getModelInvites?modelId=${modelId}`);
        if (res.ok) {
          const body = await res.json();
          setInvitations(body.invites);
        } else {
          console.error("Failed to fetch invitations");
        }
      } catch (error) {
        console.error("Error fetching invitations:", error);
      }
    };
    getInvites();
  }, [modelId]);

  return (
    <div className="container mx-auto p-4">
      {invitations.map((invite, index) => (
        <InvitationCard invite={invite} key={index} />
      ))}
    </div>
  );
}