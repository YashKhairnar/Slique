import { MessageList } from "../UIComponents/messageList";
import Navbar from "../UIComponents/navigation/Navbar";
import { MessageDetail } from "../UIComponents/message-details";
import { SessionProvider } from "next-auth/react";

export default function MessagePage() {
  return (
    <SessionProvider>
      <div className="h-screen flex flex-col">
        <Navbar />
        <div className="flex flex-1 overflow-hidden p-4">
          <div className="w-1/4 h-full border-r overflow-y-auto">
            <MessageList />
          </div>
          <div className="w-3/4 h-full overflow-y-auto">
            <MessageDetail />
          </div>
        </div>
      </div>
    </SessionProvider>
  );
}