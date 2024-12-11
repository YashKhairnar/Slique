'use client'
import Navbar from "../UIComponents/Navbar";
import { useRouter } from "next/navigation";

export default function Register() {
    const router = useRouter()
  return (
    <>
      <div className="bg-[#f5f5f5] w-full h-screen flex justify-center items-center flex-col">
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
              className="w-full py-3 bg-[#C8AE7E] text-white rounded-md hover:bg-[#b9986e] transition"
            //   onClick={() => console.log("Register as Model")}
            >
              Register as Model
            </button>
            <button
              className="w-full py-3 bg-[#C8AE7E] text-white rounded-md hover:bg-[#b9986e] transition"
            //   onClick={() => console.log("Register as Client")}
            >
              Register as Client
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
    </>
  );
}
