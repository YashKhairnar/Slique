'use client'
// → Credentials provider's authorize function is called
// → Checks database for user with provided email
// → If user found:
//   - Compares password hash using bcrypt
//   - If match: creates session and JWT
//   - If no match: returns error
// → Redirects based on result
// import Navbar from "../../UIComponents/Navbar";
// import Link from "next/link";
// import { useForm } from "react-hook-form";
// import { signUpSchema } from "@/app/zod";
// import { z } from "zod";
// import { useState } from "react";
// import { handleCredentialsLogin } from "@/app/actions/authActions";
// import { zodResolver } from "@hookform/resolvers/zod"; // Add this import
// import { SessionProvider } from "next-auth/react";

// type LoginFormData = z.infer<typeof signUpSchema>;

// export default function Login() {
//   const [globalError, setGlobalError] = useState<string>("");
//   const {
//     register,
//     handleSubmit,
//     formState: { errors, isSubmitting },
//   } = useForm<LoginFormData>({
//     resolver: zodResolver(signUpSchema),
//     defaultValues: {
//       email: "",
//       password: ""
//     }
//   });
  
//   const onSubmit = async (values: LoginFormData) => {
//     try {
//       const result = await handleCredentialsLogin(values);
//       if (result?.message) {
//         setGlobalError(result.message);
//       }
//     } catch (error) {
//       setGlobalError("An unexpected error occurred. Please try again.");
//     }
//   };

//   return (
//     <div className="flex flex-col h-screen">
//       <SessionProvider>
//         <Navbar/>
//       </SessionProvider>
//       <div className="relative bg-[#f5f5f5] w-full h-screen flex flex-col justify-center items-center">
//         <div className="bg-[#E1E1E1] w-96 h-auto flex flex-col px-8 py-10 border border-black rounded-md shadow-lg">
//           <div className="text-center mb-6">
//             <h3 className="text-2xl font-semibold mb-2">Login</h3>
//             <p className="text-sm text-gray-700">
//               Welcome Back! Please enter your details.
//             </p>
//           </div>

//           {globalError && (
//             <div className="mb-4 p-2 text-red-500 text-center bg-red-100 rounded">
//               {globalError}
//             </div>
//           )}

//           <form 
//             className="space-y-4" 
//             onSubmit={handleSubmit(onSubmit)}
//           >
//             <div>
//               <label htmlFor="email" className="block text-sm font-medium text-gray-700">
//                 Email
//                 <input 
//                   {...register('email')}
//                   type="email"
//                   placeholder="Enter your email" 
//                   className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300 ${
//                     errors.email ? 'border-red-500' : ''
//                   }`}
//                 />
//               </label>
//               {errors.email && (
//                 <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
//               )}
//             </div>

//             <div>
//               <label htmlFor="password" className="block text-sm font-medium text-gray-700">
//                 Password
//                 <input 
//                   {...register('password')}
//                   type="password" 
//                   placeholder="Enter your password"
//                   className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300 ${
//                     errors.password ? 'border-red-500' : ''
//                   }`}
//                 />
//               </label>
//               {errors.password && (
//                 <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>
//               )}
//             </div>

//             <button
//               type="submit"
//               disabled={isSubmitting}
//               className={`w-full bg-black text-white px-4 py-2 rounded-lg transition-colors ${
//                 isSubmitting 
//                   ? 'opacity-50 cursor-not-allowed' 
//                   : 'hover:bg-blue-600'
//               }`}
//             >
//               {isSubmitting ? 'Logging in...' : 'Login'}
//             </button>
//           </form>

//           <div className="text-center mt-4">
//             <p className="text-sm text-gray-700">
//               Don't have an account?{' '}
//               <Link href="/auth/signup" className="text-black font-bold underline cursor-pointer hover:text-blue-600 transition-colors">
//                 SignUp here
//               </Link>
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

'use client'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { SessionProvider, signIn} from 'next-auth/react'
import { signUpSchema } from '@/app/zod'
import Navbar from '@/app/UIComponents/navigation/Navbar'
import Link from 'next/link'

export default function Login() {
  const [error, setError] = useState<string>('')
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(signUpSchema)
  })

  const onSubmit = async (data: any) => {
    try {
      //login with credentials provider just like we did in signup
      const result = await signIn('credentials', {
        email: data.email,
        password: data.password,
        redirect: true,
        callbackUrl: '/'
      })

      if (result?.error) {
        setError(result.error)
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
            <h3 className="text-2xl font-bold mb-2">Login</h3>
            <p className="text-gray-600">
              Welcome Back! Please enter your details.
            </p>
          </div>

          {/* Error Alert */}
          {error && (
            <div className="mb-6 p-4 rounded-md bg-red-50 border border-red-200">
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}

          {/* Login Form */}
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
                className="w-full px-4 py-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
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
                placeholder="Enter your password"
                className="w-full px-4 py-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
              />
              {errors.password && (
                <p className="text-red-500 text-xs mt-1">{errors.password.message as string}</p>
              )}
            </div>

            <button 
              type="submit"
              className="w-full bg-black text-white py-2.5 rounded-md hover:bg-gray-800 focus:ring-2 focus:ring-offset-2 focus:ring-gray-800 transition-colors"
            >
              Login
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-[#E1E1E1] text-gray-500">Or continue with</span>
            </div>
          </div>

          {/* Social Login Buttons */}
          <div className="space-y-4">
            <button 
              onClick={() => signIn('google', { callbackUrl: '/' })}
              className="flex items-center justify-center w-full px-4 py-2.5 bg-white rounded-md border border-gray-300 hover:bg-gray-50 focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="24" height="24" viewBox="0 0 48 48">
                <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"></path>
                <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"></path>
                <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"></path>
                <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"></path>
              </svg>
              <span className="ml-3 font-medium">Sign In with Google</span>
            </button>

            <button 
              onClick={() => signIn('kakao', { callbackUrl: '/' })}
              className="flex items-center justify-center w-full px-4 py-2.5 bg-[#FEE500] rounded-md hover:bg-[#FDD800] focus:ring-2 focus:ring-offset-2 focus:ring-[#FEE500] transition-colors"
            >
             <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 256 256" id="kakaotalk">
                <path fill="#FFE812" d="M256 236c0 11.046-8.954 20-20 20H20c-11.046 0-20-8.954-20-20V20C0 8.954 8.954 0 20 0h216c11.046 0 20 8.954 20 20v216z"></path>
                <path d="M128 36C70.562 36 24 72.713 24 118c0 29.279 19.466 54.97 48.748 69.477-1.593 5.494-10.237 35.344-10.581 37.689 0 0-.207 1.762.934 2.434s2.483.15 2.483.15c3.272-.457 37.943-24.811 43.944-29.04 5.995.849 12.168 1.29 18.472 1.29 57.438 0 104-36.712 104-82 0-45.287-46.562-82-104-82z"></path>
                <path fill="#FFE812" d="M70.5 146.625c-3.309 0-6-2.57-6-5.73V105.25h-9.362c-3.247 0-5.888-2.636-5.888-5.875s2.642-5.875 5.888-5.875h30.724c3.247 0 5.888 2.636 5.888 5.875s-2.642 5.875-5.888 5.875H76.5v35.645c0 3.16-2.691 5.73-6 5.73zM123.112 146.547c-2.502 0-4.416-1.016-4.993-2.65l-2.971-7.778-18.296-.001-2.973 7.783c-.575 1.631-2.488 2.646-4.99 2.646a9.155 9.155 0 0 1-3.814-.828c-1.654-.763-3.244-2.861-1.422-8.52l14.352-37.776c1.011-2.873 4.082-5.833 7.99-5.922 3.919.088 6.99 3.049 8.003 5.928l14.346 37.759c1.826 5.672.236 7.771-1.418 8.532a9.176 9.176 0 0 1-3.814.827c-.001 0 0 0 0 0zm-11.119-21.056L106 108.466l-5.993 17.025h11.986zM138 145.75c-3.171 0-5.75-2.468-5.75-5.5V99.5c0-3.309 2.748-6 6.125-6s6.125 2.691 6.125 6v35.25h12.75c3.171 0 5.75 2.468 5.75 5.5s-2.579 5.5-5.75 5.5H138zM171.334 146.547c-3.309 0-6-2.691-6-6V99.5c0-3.309 2.691-6 6-6s6 2.691 6 6v12.896l16.74-16.74c.861-.861 2.044-1.335 3.328-1.335 1.498 0 3.002.646 4.129 1.772 1.051 1.05 1.678 2.401 1.764 3.804.087 1.415-.384 2.712-1.324 3.653l-13.673 13.671 14.769 19.566a5.951 5.951 0 0 1 1.152 4.445 5.956 5.956 0 0 1-2.328 3.957 5.94 5.94 0 0 1-3.609 1.211 5.953 5.953 0 0 1-4.793-2.385l-14.071-18.644-2.082 2.082v13.091a6.01 6.01 0 0 1-6.002 6.003z"></path>
              </svg>
              <span className="ml-3 font-medium text-[#391B1B]">Sign In with Kakao</span>
            </button>
          </div>

          {/* Sign Up Link */}
          <div className="mt-8 text-center">
            <p className="text-gray-600">
              Don't have an account?{' '}
              <Link 
                href="/auth/signup" 
                className="font-semibold text-black hover:text-blue-600 transition-colors"
              >
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
);
}