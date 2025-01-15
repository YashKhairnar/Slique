'use client'
import { useState } from "react";
import Navbar from "../UIComponents/Navbar";
import { signInWithGoogle } from "../utility/signFun";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Register() {
  const router =  useRouter()
  const [userData, setUserData] = useState({
    // id: '',
    // name: '',
    // email: '',
    // emailVerified: null,
    // password: '',
    // image: '',
    // accounts: [],
    // sessions: [],
    // Authenticator: [],
    // createdAt: new Date().toISOString(),
    // updatedAt: new Date().toISOString(),
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    setUserData({
      ...userData,
      [e.target.name]: e.target.value,
    });
  };

  // Using standard event handler without async/await
  const handleSubmit = async(e) => {
    e.preventDefault();
  
    try {
      const response = await fetch('/api/signup_api', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Signup failed');
      }

      // Success
      alert('User signed up successfully!');
      router.push('/login');
    } catch (error) {
      console.error(error)
    } 
  };

  return (
    <div className="flex flex-col h-screen">
      <Navbar />
      <div className="bg-[#f5f5f5] w-full flex flex-1 justify-center items-center flex-col">
        <div className="bg-[#E1E1E1] w-96 h-auto flex flex-col px-8 py-10 border border-black rounded-md shadow-lg">
          <div className="text-center mb-6">
            <h3 className="text-2xl font-semibold mb-2">Sign Up</h3>
            <p className="text-sm text-gray-700">Join Glück and start your journey with us!</p>
          </div>
          
          {/* email and password form */}
          <div className="space-y-4 mb-6">
            <form className="space-y-4"  onSubmit={handleSubmit}>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                  Email Address
                </label>
                <input
                  name="email"
                  type="email"
                  id="email"
                  placeholder="Enter your email"
                  value={userData.email}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
                  required
                />
              </div>
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                  Password
                </label>
                <input
                  name="password"
                  type="password"
                  id="password"
                  placeholder="Enter your password"
                  value={userData.password}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-black text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
              >
                Sign Up
              </button>
            </form>

            <div className="relative my-6">
              <div className="relative text-center">
                <span className="px-2 text-gray-500 text-sm">OR</span>
              </div>
            </div>

            {/* socials */}
            <div className="flex flex-col space-y-4">
              <form action={signInWithGoogle}>
                <button 
                  type="submit" 
                  className="flex items-center justify-center w-full px-4 py-2 bg-white text-black rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="30" height="30" viewBox="0 0 48 48">
                    <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"></path>
                    <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"></path>
                    <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"></path>
                    <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"></path>
                  </svg>
                  <span className="px-2">Sign in with Google</span>
                </button>
              </form>

              <form action={signInWithGoogle}>
                <button 
                  type="submit" 
                  className="flex items-center justify-center w-full px-4 py-2 bg-white text-black rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="30" height="30" viewBox="0 0 48 48">
                    <path fill="#FEE500" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"></path>
                  </svg>
                  <span className="px-2">Sign in with Kakao</span>
                </button>
              </form>
            </div>
          </div>

          <div className="text-center mt-4">
            <p className="text-sm text-gray-700">
              Already have an account?{' '}
              <Link href="/login" className="text-black font-bold underline cursor-pointer hover:text-blue-600 transition-colors">
                Login here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}