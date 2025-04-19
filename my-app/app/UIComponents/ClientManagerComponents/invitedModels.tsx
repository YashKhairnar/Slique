'use client'
import { useEffect, useState } from "react"
import { useSession } from "next-auth/react"
import React from 'react';
import Link from 'next/link';

const StatusBadge = ({ status }) => {
  const badgeStyles = {
    Pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    Accepted: 'bg-green-100 text-green-800 border-green-200',
    Declined: 'bg-red-100 text-red-800 border-red-200'
  };

  return (
    <span className={`px-2 py-1 text-xs font-medium rounded-full border ${badgeStyles[status] || 'bg-gray-100 text-gray-800 border-gray-200'}`}>
      {status}
    </span>
  );
};

const InvitationCard = ({ invitation }) => {
  const { id, status, model, job } = invitation;

  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="p-5">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-1">{model.basicInfo.firstname} {model.basicInfo.lastname}</h3>
            <p className="text-sm text-gray-600">Invitation ID: {id}</p>
          </div>
          <StatusBadge status={status} />
        </div>

        <div className="space-y-3 mb-4">
          <div className="flex items-start">
            <div className="min-w-8 mr-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">Job Title</p>
              <p className="text-sm text-gray-700">{job.title}</p>
            </div>
          </div>

          <div className="flex items-start">
            <div className="min-w-8 mr-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 2a8 8 0 100 16 8 8 0 000-16zm0 14a6 6 0 110-12 6 6 0 010 12z" clipRule="evenodd" />
                <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3.586l2.707 2.707a1 1 0 01-1.414 1.414l-3-3A1 1 0 019 10V6a1 1 0 011-1z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">Sent On</p>
              <p className="text-sm text-gray-700">{new Date().toLocaleDateString()}</p>
            </div>
          </div>
        </div>

        <div className="flex gap-2 pt-3 border-t border-gray-100">
          <Link href={`/models/${model.userId}`} className="flex-1">
            <button className="w-full py-2 px-4 bg-white text-blue-600 text-sm font-medium border border-blue-600 rounded-md hover:bg-blue-50 transition-colors">
              View Profile
            </button>
          </Link>
          
          <Link href={`/jobDescription?jobId=${job.id}`} className="flex-1">
            <button className="w-full py-2 px-4 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 transition-colors">
              Job Details
            </button>
          </Link>

          {status === 'Accepted' && (
          <div >
            <button className="w-full py-2 px-4 bg-green-600 text-white text-sm font-medium rounded-md hover:bg-green-700 transition-colors">
              Start Contract
            </button>
          </div>
        )}
        </div>

      </div>
    </div>
  );
};

export default function InvitedModel(){
    const [invites, setInvites] = useState([]);
    const { data: session } = useSession();
    const clientId = session?.user?.id;

    useEffect(() => {
        const getInvites = async () => {
            const res = await fetch(`/api/Invites?clientId=${clientId}`);
            const body = await res.json();
            const invites = body['invites'];
            setInvites(invites);
        };
        getInvites();
    }, [clientId]);

    return (
        <div className="mt-2">
            <div className="flex justify-between p-4">
                <h1 className="text-2xl font-semibold">Invited Models</h1>
            </div>

            {/* table of invites  */}
            {invites.map((invite, index) => (
                <div key={index}>
                    <InvitationCard invitation={invite} />
                </div>
            ))}
        </div>
    );
}