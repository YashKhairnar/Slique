import {MessageList} from "../UIComponents/messageList";
import Navbar from "../UIComponents/Navbar";
import {MessageDetail} from "../UIComponents/message-details";


export default function message(){
    return(
        <>
        <Navbar/>
        <div className="flex h-full">
                <MessageList />
                <MessageDetail />
        </div>
    </>
    );
}