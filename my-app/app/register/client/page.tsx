import Navbar from "@/app/UIComponents/navigation/Navbar"
import { SessionProvider } from "next-auth/react";
import ClientRegister from "@/app/UIComponents/ClientRegister";

export default function Signup() {
  return (
    <div>
    <SessionProvider>
      <Navbar/>
    </SessionProvider>
    <ClientRegister/>
    </div>
  );
}