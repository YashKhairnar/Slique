'use client'
import Navbar from "../UIComponents/Navbar";
import Link from "next/link";
import { SessionProvider, signIn } from "next-auth/react";

export default function Login() {
  const credentialsAction = (formData:FormData)=>{
    signIn("credentials",formData)
  }
  return (
    <div className="flex flex-col h-screen">
      <SessionProvider>
              <Navbar/>
      </SessionProvider>
      <div className="relative bg-[#f5f5f5] w-full h-screen flex flex-col justify-center items-center">
        <div className="bg-[#E1E1E1] w-96 h-auto flex flex-col px-8 py-10 border border-black rounded-md shadow-lg">
          <div className="text-center mb-6">
            <h3 className="text-2xl font-semibold mb-2">Login</h3>
            <p className="text-sm text-gray-700">
              Welcome Back! Please enter your details.
            </p>
          </div>

          <div className="space-y-4 mb-6">
            <form 
              className="space-y-4" 
              action={credentialsAction}
            >
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                  Email
                  <input 
                    name="email" 
                    type="email"
                    placeholder="Enter your email" 
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
                    required 
                  />
                </label>
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                  Password
                  <input 
                    name="password" 
                    type="password" 
                    placeholder="Enter your password"
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
                    required 
                  />
                </label>
              </div>

              <button
                type="submit"
                className="w-full bg-black text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
              >
                Login
              </button>
            </form>
          </div>

          
          <div className="text-center mt-4">
            <p className="text-sm text-gray-700">
              Don't have an account?{' '}
              <Link href="/signup" className="text-black font-bold underline cursor-pointer hover:text-blue-600 transition-colors">
                SignUp here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}