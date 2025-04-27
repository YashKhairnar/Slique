'use client'
import { useEffect, useState } from "react";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { registerUser } from "@/app/actions/authActions";
import {signUpSchema} from "@/app/zod"


export default function SignUp() {
  const [error, setError] = useState<string>('')
  const [ showMessage, setShowMessage] = useState(false)
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(signUpSchema)
  })

  const onSubmit = async (data) => {
    try {
      // Register with email/password using the authAction
      const result = await registerUser(data)
      
      if (!result.success) {
        setError(result.error || 'Something went wrong')
        return
      }

      //give a call to the emial verificaiton api
      try{
        const res = await fetch('/api/send_verification_email',{
        method : "POST",
        headers : {
          'Content-Type':'application/json'
        },
        body:JSON.stringify({email:data.email}),
          })
          if(res.ok){
            setShowMessage(true)
          }
        }catch(error){
          console.log("Error in sending verification email", error)
      }

      //use effect to show verifcation card
      useEffect(()=>{
        if(showMessage){
          const timer = setTimeout(()=>{
            setShowMessage(false);
          },5000)
        return () => clearTimeout(timer);
        }
      },[showMessage])

      // After successful registration and email verification, sign in using credentials provider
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
  
          {/* if clicked on signup , verify email */}
          {showMessage && (
            <div className="mt-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded z-10">
              Verification mail sent to your email !
            </div>
          )}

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