'use client'
import Navbar from "../UIComponents/Navbar";
import { useRouter } from 'next/navigation'

const colors = {
  background: "#FFD2A0",
};

export default function Login() {
    const router = useRouter()

  return (
    <div className="flex flex-col h-screen">
      <Navbar/>
      <div className="relative bg-[#f5f5f5] w-full h-screen flex  flex-col justify-center items-center">
        {/* images */}
        <img src="/imgs/login1.png" alt="img1" className="absolute top-0 right-0 w-50 h-50 m-4" />
        <img src="/imgs/login2.png" alt="img1" className="absolute bottom-0 left-0 w-50 h-50 m-4" />
        {/* Login Card */}
        <div className="bg-[#E1E1E1] w-96 h-auto flex flex-col px-8 py-10 border border-black rounded-md shadow-lg">
          {/* Header */}
          <div className="text-center mb-6">
            <h3 className="text-2xl font-semibold mb-2">Login</h3>
            <p className="text-sm text-gray-700">
              Welcome Back! Please enter your details.
            </p>
          </div>

          {/* Email and Password Inputs */}
          <div className="space-y-4 mb-6">
            <input
              type="email"
              placeholder="Email address"
              className="w-full py-3 px-4 text-black border border-black rounded-md focus:outline-none focus:ring-2 focus:ring-[#C8AE7E]"
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full py-3 px-4 text-black border border-black rounded-md focus:outline-none focus:ring-2 focus:ring-[#C8AE7E]"
            />
          </div>

          {/* Login Button */}
          <button className="bg-[#C8AE7E] text-white py-3 rounded-md hover:bg-[#b9986e] transition">
            Login
          </button>

          {/* Redirect to Signup */}
          <div className="text-center mt-4">
            <p className="text-sm text-gray-700">
              Don&apos;t have an account?{" "}
              <span onClick={()=>router.push('/signup')} className="text-[#C8AE7E] underline cursor-pointer">
                Sign Up here
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
