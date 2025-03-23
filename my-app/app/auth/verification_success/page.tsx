// app/auth/verification-success/page.tsx

'use client';
import Link from 'next/link';
import Lottie from 'lottie-react'
import doneAnimation from '@/public/animations/successfully-done.json'

export default function VerificationSuccess() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#f5f5f5] px-4">
<<<<<<< HEAD
      <div className=" w-full max-w-md rounded-lg shadow-xl border border-gray-200 p-8 text-center">
=======
      <div className=" w-full h-full p-8 text-center">
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
        <Lottie
          animationData={doneAnimation} 
          loop={true} 
          className="w-40 mx-auto mb-4" 
        />
        <h1 className="text-2xl font-bold mb-4">Email Verified Successfully!</h1>
        <p className="text-gray-600 mb-6">
          Your email has been verified. You can now access all features of your account.
        </p>
        <Link 
          href="/"
          className="inline-block bg-black text-white px-6 py-2.5 rounded-md hover:bg-gray-800 transition-colors"
        >
          Go to Homepage
        </Link>
      </div>
    </div>
  );
}