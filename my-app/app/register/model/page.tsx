import Navbar from "@/app/UIComponents/navigation/Navbar"
import Sidebar from "@/app/UIComponents/modelregister/registerbar"
import { SessionProvider } from "next-auth/react"

export default function Signup(){
    return (
        <>
        <SessionProvider>
          <Navbar/>
        </SessionProvider>

        <div className="flex">  
          <Sidebar />  
        </div>
        </>
    )
}