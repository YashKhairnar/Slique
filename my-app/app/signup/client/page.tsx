import Navbar from "@/app/UIComponents/Navbar"
import InviteModal from "@/app/UIComponents/invitecard"

export default function Signup(){
    return (
        <div className="flex flex-col h-screen">
            <Navbar/>
            <InviteModal/>
            {/* <div className="m-4">
                Welcome to the client registration page
            </div> */}

        </div>
    )
}