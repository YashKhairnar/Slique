'use client'
import Navbar from "../UIComponents/Navbar";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Register() {
    const router = useRouter()
  return (
    <div className="flex flex-col h-screen">
      <Navbar/>
      <div className="bg-[#f5f5f5] w-full flex flex-1 justify-center items-center flex-col">
        {/* Registration Card */}
        <div className="bg-[#E1E1E1] w-96 h-auto flex flex-col px-8 py-10 border border-black rounded-md shadow-lg">
          {/* Header */}
          <div className="text-center mb-6">
            <h3 className="text-2xl font-semibold mb-2">Register</h3>
            <p className="text-sm text-gray-700">Join Glück and start your journey with us!</p>
          </div>

          {/* Registration Options */}
          <div className="space-y-4 mb-6">
            <button
              className="w-full py-3 bg-black text-white py-3 rounded-md hover:bg-[#00FFFF] hover:text-black transition"
            //   onClick={() => console.log("Register as Model")}
            >
              <Link href='/signup/model'>Register as Model</Link>
            </button>

            
            <button
              className="w-full py-3 bg-black text-white py-3 rounded-md hover:bg-[#00FFFF] hover:text-black transition"
            //   onClick={() => console.log("Register as Client")}
            >
              <Link href='/signup/client'>Register as Client</Link>
            </button>

          </div>

          {/* Redirect to Login */}
          <div className="text-center mt-4">
            <p className="text-sm text-gray-700">
              Already have an account?{' '}
              <span onClick={() => router.push('/login')} className="text-[#C8AE7E] underline cursor-pointer">
                Login here
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
