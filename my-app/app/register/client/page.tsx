import Navbar from "@/app/UIComponents/navigation/Navbar"
import { SessionProvider } from "next-auth/react";

export default function Signup() {
  return (
    <>
    <SessionProvider>
      <Navbar/>
    </SessionProvider>
    </>
  );
}