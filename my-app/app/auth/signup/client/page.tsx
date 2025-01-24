'use client'

import Navbar from "@/app/UIComponents/Navbar"
import { signIn } from "@/app/auth";
import ClientRegister from "@/app/UIComponents/ClientRegister";


export default function Signup() {
  return (
    <>
    <Navbar/>
    <ClientRegister/>
    </>
  );
}

