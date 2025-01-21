import {MessageList} from "../UIComponents/messageList";
import Navbar from "../UIComponents/navigation/Navbar";
import {MessageDetail} from "../UIComponents/message-details";
import { SessionProvider } from "next-auth/react";


export default function message(){
    return(
        <>
        <SessionProvider>
                <Navbar/>
        </SessionProvider>
        <div className="flex h-full">
                <MessageList />
                <MessageDetail />
        </div>
    </>
    );
}