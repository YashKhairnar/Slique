"use client";
import React, { useState, useMemo, useEffect } from "react";
import {
  format,
  startOfMonth,
  endOfMonth,
  addMonths,
  subMonths,
  isSameDay,
  isToday,
} from "date-fns";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";

const jobColors = [
  { name: 'blue', bg: 'bg-blue-100', border: 'border-blue-300', dot: 'bg-blue-500', text: 'text-blue-700', hex: '#3B82F6' },
  { name: 'green', bg: 'bg-green-100', border: 'border-green-300', dot: 'bg-green-500', text: 'text-green-700', hex: '#10B981' },
  { name: 'purple', bg: 'bg-purple-100', border: 'border-purple-300', dot: 'bg-purple-500', text: 'text-purple-700', hex: '#8B5CF6' },
  { name: 'orange', bg: 'bg-orange-100', border: 'border-orange-300', dot: 'bg-orange-500', text: 'text-orange-700', hex: '#F97316' },
  { name: 'pink', bg: 'bg-pink-100', border: 'border-pink-300', dot: 'bg-pink-500', text: 'text-pink-700', hex: '#EC4899' },
  { name: 'teal', bg: 'bg-teal-100', border: 'border-teal-300', dot: 'bg-teal-500', text: 'text-teal-700', hex: '#14B8A6' },
  { name: 'indigo', bg: 'bg-indigo-100', border: 'border-indigo-300', dot: 'bg-indigo-500', text: 'text-indigo-700', hex: '#6366F1' },
  { name: 'rose', bg: 'bg-rose-100', border: 'border-rose-300', dot: 'bg-rose-500', text: 'text-rose-700', hex: '#F43F5E' }
];

const ProjectScheduleCalendar = () => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState(null);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        const response = await fetch("/api/contract");
        const data = await response.json();

        const transformedJobs = data.contracts.map((contract) => ({
          id: contract.job.id,
          name: contract.job.title || "Untitled Job",
          startDate: contract.job.startDate,
          endDate: contract.job.endDate,
          status: contract.job.status,
          client: contract.client.companyName || "Unknown Client",
        }));

        setJobs(transformedJobs);

      } catch (error) {
        console.error("Error fetching jobs:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  const colorizedJobs = useMemo(() => {
    return jobs.map((job, index) => ({
      ...job,
      color: jobColors[index % jobColors.length],
    }));
  }, [jobs]);

  useEffect(() => { 
    console.log("Colorized Jobs:", colorizedJobs);
  }
  , [colorizedJobs]);

  const getJobsForDate = (date) => {
    return colorizedJobs.filter((job) => {
      const currentDate = new Date(date);
      currentDate.setHours(0, 0, 0, 0);
      const startDate = new Date(job.startDate);
      const endDate = new Date(job.endDate);
      startDate.setHours(0, 0, 0, 0);
      endDate.setHours(0, 0, 0, 0);
      return currentDate >= startDate && currentDate <= endDate;
    });
  };


  const daysInMonth = useMemo(() => {
    const start = startOfMonth(currentMonth);
    const end = endOfMonth(currentMonth);
    const firstDayOfMonth = start.getDay();
    const days = [];

    for (let i = 0; i < firstDayOfMonth; i++) {
      const paddingDay = new Date(start);
      paddingDay.setDate(paddingDay.getDate() - (firstDayOfMonth - i));
      days.push(paddingDay);
    }

    const daysCount = end.getDate();
    for (let i = 1; i <= daysCount; i++) {
      days.push(new Date(currentMonth.getFullYear(), currentMonth.getMonth(), i));
    }

    return days;
  }, [currentMonth]);

  const goToPreviousMonth = () => setCurrentMonth((prev) => subMonths(prev, 1));
  const goToNextMonth = () => setCurrentMonth((prev) => addMonths(prev, 1));
  const goToToday = () => setCurrentMonth(new Date());

  const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <div className="w-full max-w-7xl mx-auto p-4 md:p-10">
      <div className="flex flex-wrap justify-between items-center mb-6 gap-3">
        <h4 className="text-2xl font-bold text-blue-700">My Calendar</h4>

        <div className="flex gap-3 items-center">
          <button
            onClick={goToPreviousMonth}
            className="p-2 hover:bg-blue-100 rounded"
          >
            <ChevronLeftIcon className="w-5 h-5" />
          </button>
          <span className="text-lg text-blue-700 font-semibold">
            {format(currentMonth, "MMMM yyyy")}
          </span>
          <button
            onClick={goToNextMonth}
            className="p-2 hover:bg-blue-100 rounded"
          >
            <ChevronRightIcon className="w-5 h-5" />
          </button>

          <button
            onClick={goToToday}
            className="ml-4 px-3 py-1 text-sm text-white bg-blue-600 hover:bg-blue-700 rounded"
          >
            Today
          </button>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-10 text-blue-600">Loading...</div>
      ) : (
        <>
          <div className="grid grid-cols-7 gap-1 md:gap-2">
            {weekdays.map((day) => (
              <div
                key={day}
                className="text-center text-gray-600 font-semibold text-sm md:text-base"
              >
                {day}
              </div>
            ))}

        {daysInMonth.map((day, index) => {
          const jobsOnDay = getJobsForDate(day);
          const isCurrentMonth = day.getMonth() === currentMonth.getMonth();
          const today = isToday(day);
          const weekend = [0, 6].includes(day.getDay());
        
          const jobColor = jobsOnDay.length > 0 ? jobsOnDay[0].color.bg : "";
        
          return (
            <div
              key={index}
              className={`relative p-1 min-h-[4rem] md:min-h-[5rem] rounded-md border transition-all
              ${!isCurrentMonth ? "bg-gray-50 text-gray-400" : jobColor || "bg-white"}
              ${today ? "border-blue-500 ring ring-blue-200" : "border-gray-200"}
              ${weekend ? "bg-blue-50" : ""}`}
            >
              <span className="text-sm font-semibold">{format(day, "d")}</span>
              <div className="absolute bottom-1 left-1 right-1 flex flex-wrap gap-1">
                {jobsOnDay.map((job) => (
                  <div
                    key={job.id}
                    onClick={() => setSelectedJob(job)}
                    className="h-1.5 rounded-full flex-1 cursor-pointer"
                    style={{
                      backgroundColor: job.color.hex,
                      minWidth: "25%",
                    }}
                  />
                ))}
              </div>
            </div>
          );
        })}

        </div>

        {/* Job Legend */}
        <div className="mt-6 border-t pt-4">
            <h6 className="text-lg font-semibold text-blue-600 mb-2">Current Jobs</h6>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
              {colorizedJobs.map((job) => (
                <div
                  key={job.id}
                  className={`p-3 rounded-lg border flex items-center space-x-3 transition-shadow hover:shadow-md ${job.color.bg} ${job.color.border}`}
                  onClick={() => setSelectedJob(job)}
                >
                  <div className={`w-4 h-4 rounded-full ${job.color.dot}`}></div>
                  <div>
                    <p className={`font-medium ${job.color.text}`}>{job.name}</p>
                    <p className="text-xs text-gray-600">
                      {new Date(job.startDate).toLocaleDateString()} -{" "}
                      {new Date(job.endDate).toLocaleDateString()}
                    </p>
                    <p className="text-xs text-gray-500">{job.client}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* Simple Job Modal */}
      {selectedJob && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex justify-center items-center z-50">
          <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md">
            <h3 className="text-xl font-semibold mb-2 text-blue-700">{selectedJob.name}</h3>
            <p className="text-sm text-gray-600 mb-1">Client: {selectedJob.client}</p>
            <p className="text-sm text-gray-600 mb-1">
              From: {format(new Date(selectedJob.startDate), "PPP")}
            </p>
            <p className="text-sm text-gray-600 mb-4">
              To: {format(new Date(selectedJob.endDate), "PPP")}
            </p>
            <button
              onClick={() => setSelectedJob(null)}
              className="mt-3 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectScheduleCalendar;
