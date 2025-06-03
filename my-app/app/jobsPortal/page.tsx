'use client'
import JobCard from "@/app/UIComponents/jobcard";
import JobNavBar from "../UIComponents/navigation/jobNavbar";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { getUserType } from "../actions/getUserType";


export default function JobPortal() {
    const [userType, setType] = useState('')
    const {data:session} = useSession()
    const userId = session?.user?.id
    const [allJobs,setAllJobs] = useState([])
    const [jobs,setJobs] = useState([])

    // Fetch user type when component mounts
    useEffect(() => {
            async function getJobs(){
                if(userId){
                    try{
                        const res = await fetch('/api/getAllJobs');
                        const body = await res.json();
                        // console.log(body.jobs)
                        setAllJobs(body.jobs)
                        setJobs(body.jobs)
                    }
                    catch(error){
                        console.error('Error fetching user type:', error);
                    }
                }
            }

            async function fetchUserType() {
              if (session?.user?.id) {
                try {
                  const result = await getUserType(session.user.id);
                  const type = result.type?.toLowerCase()||"";
                  setType(type);
                } catch (error) {
                  console.error('Error fetching user type:', error);
                }
              }
            }
            
          fetchUserType();
          getJobs();

    }, [userId]);


    // Filter jobs based on client or recruiter category type
    const filterJobRecruiterCategory = (cat:string)=>{
      if(cat==='all'){
        setJobs(allJobs)
      }
      else{
        const filteredJobs = allJobs.filter((job) => {
          return job.client.categories.some((category) => category === cat);
        });
        setJobs(filteredJobs)
      }
    }

    //filter by job types by gender
    const genderFilter = (gender:string)=>{
      const filteredJobs = allJobs.filter((job)=>{
        return job.gender===gender;
      })
      setJobs(filteredJobs)
    }

    //filter based on job dates
    // const dateFilter = ( expectedDate:Date)=>{
    //   const filteredJobs = allJobs.filter((job)=>{
    //     return job.expected_shooting_date_range === expectedDate;
    //   })
    // }

    return (
        <div className="flex flex-col h-screen">
                <JobNavBar userType={userType} filterCat={filterJobRecruiterCategory} genderFilter={genderFilter}/>
                <div className="w-full">
                    <div className="container mx-auto flex flex-col justify-start w-full">
                        <h1 className="font-bold text-3xl m-4">{userType=='Model' ? <span>Jobs you might like</span>: <span>Latest Job Posts</span>}</h1>
                        {
                            jobs!=null && jobs.length > 0 ? (
                                jobs.map((post) => (
                                    <JobCard key={post.id} post={post} userType={userType} />
                                ))
                            ) : (
                                <div className="text-center text-gray-500 mt-8">
                                    <p>No jobs available at the moment.</p>
                                </div>
                            )
                        }
                    </div>
                </div>
            
        </div>
    );
}