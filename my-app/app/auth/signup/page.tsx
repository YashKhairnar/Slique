'use client'
// → Form data is validated using Zod schema
// → registerUser function is called
// → Checks if email already exists
// → If new email:
//   - Password is hashed using bcrypt
//   - New user is created in database
// → After successful registration:
//   - Automatically logs user in using credentials provider
//   - Redirects to homepage or dashboard

{/* → Redirects to Google OAuth consent screen
          → User authorizes the application
          → Google returns user data
          → NextAuth creates:
            - New user record (if email doesn't exist)
            - New account record (linking Google account)
            - New session
          → Redirects back to application */}

import { useState } from "react";
import Navbar from "@/app/UIComponents/navigation/Navbar";
import Link from "next/link";
import { SessionProvider, signIn } from "next-auth/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { registerUser } from "@/app/actions/authActions";
import {signUpSchema} from "@/app/zod"

export default function SignUp() {
  const [error, setError] = useState<string>('')
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(signUpSchema)
  })

  const onSubmit = async (data: any) => {
    try {
      // Register with email/password using the authAction
      const result = await registerUser(data)
      
      if (!result.success) {
        setError(result.error || 'Something went wrong')
        return
      }

      // After successful registration, sign in using credentials provider
      const signInResult = await signIn('credentials', {
        email: data.email,
        password: data.password,
        redirect: true,
        callbackUrl: '/'
      })
      //gets the user object from auth.tsx
      if (signInResult?.error) {
        setError(signInResult.error)
      }

    } catch (error) {
      setError((error as Error).message)
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      <SessionProvider>
        <Navbar/>
      </SessionProvider>
      
      <div className="flex-1 bg-[#f5f5f5] flex justify-center items-center px-4 py-8">
        <div className="bg-[#E1E1E1] w-full max-w-md rounded-lg shadow-xl border border-gray-200 p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold mb-2">Sign Up</h3>
            <p className="text-gray-600">
              Join Glück and start your journey with us!
            </p>
          </div>
  
          {/* Sign Up Form */}
          <form 
            className="space-y-6"
            onSubmit={handleSubmit(onSubmit)}
          >
            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email
              </label>
              <input 
                {...register('email')} 
                type="email" 
                placeholder="Enter your email"
                className="w-full px-4 py-2.5 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1">{errors.email.message as string}</p>
              )}
            </div>
  
            <div className="space-y-2">
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <input 
                {...register('password')} 
                type="password" 
                placeholder="Create a password"
                className="w-full px-4 py-2.5 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
              />
              {errors.password && (
                <p className="text-red-500 text-xs mt-1">{errors.password.message as string}</p>
              )}
            </div>
  
            <button 
              type="submit"
              className="w-full bg-black text-white py-2.5 rounded-md hover:bg-gray-800 focus:ring-2 focus:ring-offset-2 focus:ring-gray-800 transition-colors font-medium"
            >
              Create Account
            </button>
          </form>
  
          {/* Login Link */}
          <div className="mt-8 text-center">
            <p className="text-gray-600">
              Already have an account?{' '}
              <Link 
                href="/auth/login" 
                className="font-semibold text-black hover:text-blue-600 transition-colors"
              >
                Log in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}