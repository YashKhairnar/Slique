import Navbar from "../UIComponents/Navbar";
import { signIn } from "../auth";
import Link from "next/link";

export default function Register() {
    
  return (
    <div className="flex flex-col h-screen">
      <Navbar/>

      <div className="bg-[#f5f5f5] w-full flex flex-1 justify-center items-center flex-col">

        {/* Singup Card */}
        <div className="bg-[#E1E1E1] w-96 h-auto flex flex-col px-8 py-10 border border-black rounded-md shadow-lg">
          {/* Header */}
          <div className="text-center mb-6">
            <h3 className="text-2xl font-semibold mb-2">Sign Up</h3>
            <p className="text-sm text-gray-700">Join Glück and start your journey with us!</p>
          </div>

          {/* creds, google and kakao providers */}
          <div className="space-y-4 mb-6">
            {/* Email and Password Form */}
            <form className="space-y-4">
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  placeholder="Enter your email"
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
                />
              </div>
              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-gray-700"
                >
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  placeholder="Enter your password"
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-black text-white px-4 py-2 rounded-lg hover:bg-blue-600"
              >
                Sign Up
              </button>
            </form>

            {/* Divider */}
            <div className="relative my-6">
              <div className="relative text-center">
                <span className="px-2 text-gray-500 text-sm">
                  OR
                </span>
              </div>
            </div>

            {/* Social Buttons */}
            <div className="flex flex-col space-y-4">
              {/* google */}
              <form
                action={async () => {
                  "use server"
                  await signIn("google", {redirectTo:"/"})
                }}
              >
                <button type="submit" className="flex items-center justify-center w-full px-4 py-2 bg-white text-black rounded-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="30" height="30" viewBox="0 0 48 48">
                  <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"></path><path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"></path><path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"></path><path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"></path>
                  </svg>
                  <span className="px-2">Sign up with Google</span></button>
              </form>

              {/* kakao */}
              <form
                action={async () => {
                  "use server"
                  await signIn("google")
                }}
              >
                <button type="submit" className="flex items-center justify-center w-full px-4 py-2 bg-white text-black rounded-lg">
                <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="30" height="30" viewBox="0 0 48 48">
                <linearGradient id="_rH8YBooyc-uwdwnRIye-a_esc0dlSS0IwW_gr1" x1="24" x2="24" y1="11.848" y2="61.644" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#fed100"></stop><stop offset="1" stopColor="#e38101"></stop></linearGradient><path fill="url(#_rH8YBooyc-uwdwnRIye-a_esc0dlSS0IwW_gr1)" d="M35,42H13c-3.866,0-7-3.134-7-7V13c0-3.866,3.134-7,7-7h22c3.866,0,7,3.134,7,7v22	C42,38.866,38.866,42,35,42z"></path><path d="M24,12c7.732,0,14,5.033,14,11.242s-6.268,11.242-14,11.242c-1.012,0-1.997-0.091-2.949-0.255l-5.615,3.713 C15.377,37.982,15.314,38,15.252,38c-0.206,0-0.389-0.198-0.32-0.427l1.479-4.892C12.557,30.679,10,27.203,10,23.242 C10,17.033,16.268,12,24,12 M24,11c-8.271,0-15,5.492-15,12.242c0,3.964,2.31,7.622,6.221,9.922l-1.246,4.119 c-0.123,0.406-0.049,0.835,0.203,1.174C14.43,38.797,14.831,39,15.252,39c0.261,0,0.516-0.077,0.736-0.223l5.289-3.498 c0.906,0.136,1.82,0.205,2.723,0.205c8.271,0,15-5.492,15-12.242C39,16.492,32.271,11,24,11L24,11z" opacity=".05"></path><path d="M24,12c7.732,0,14,5.033,14,11.242s-6.268,11.242-14,11.242c-1.012,0-1.997-0.091-2.949-0.255l-5.615,3.713 C15.377,37.982,15.314,38,15.252,38c-0.206,0-0.389-0.198-0.32-0.427l1.479-4.892C12.557,30.679,10,27.203,10,23.242 C10,17.033,16.268,12,24,12 M24,11.5c-7.995,0-14.5,5.268-14.5,11.742c0,3.896,2.352,7.49,6.315,9.686l-1.361,4.5 c-0.077,0.254-0.031,0.521,0.125,0.732c0.158,0.213,0.409,0.34,0.673,0.34c0.163,0,0.322-0.048,0.46-0.14l5.451-3.605 c0.944,0.152,1.897,0.229,2.837,0.229c7.995,0,14.5-5.268,14.5-11.742C38.5,16.768,31.995,11.5,24,11.5L24,11.5z" opacity=".07"></path><path fill="#343434" d="M24,12c-7.732,0-14,5.033-14,11.242c0,3.961,2.557,7.436,6.412,9.439l-1.479,4.892	c-0.09,0.297,0.244,0.542,0.504,0.37l5.615-3.713c0.951,0.164,1.937,0.255,2.949,0.255c7.732,0,14-5.033,14-11.242S31.732,12,24,12z"></path><linearGradient id="_rH8YBooyc-uwdwnRIye-b_esc0dlSS0IwW_gr2" x1="16.364" x2="16.364" y1="11.848" y2="61.644" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#fed100"></stop><stop offset="1" stopColor="#e38101"></stop></linearGradient><path fill="url(#_rH8YBooyc-uwdwnRIye-b_esc0dlSS0IwW_gr2)" d="M18.91,20.636 c0-0.351-0.285-0.636-0.636-0.636h-3.818c-0.351,0-0.636,0.285-0.636,0.636c0,0.351,0.285,0.636,0.636,0.636h1.273v5.091 c0,0.351,0.285,0.636,0.636,0.636c0.351,0,0.636-0.285,0.636-0.636v-5.091h1.273C18.625,21.273,18.91,20.988,18.91,20.636z"></path><linearGradient id="_rH8YBooyc-uwdwnRIye-c_esc0dlSS0IwW_gr3" x1="31.636" x2="31.636" y1="11.848" y2="61.644" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#fed100"></stop><stop offset="1" stopColor="#e38101"></stop></linearGradient><path fill="url(#_rH8YBooyc-uwdwnRIye-c_esc0dlSS0IwW_gr3)" d="M34.045,25.97l-2.359-3.002 c-0.008-0.011-0.021-0.015-0.03-0.025l1.857-1.857c0.249-0.248,0.249-0.651,0-0.9c-0.248-0.249-0.651-0.249-0.9,0l-2.249,2.249 v-1.799c0-0.351-0.285-0.636-0.636-0.636s-0.636,0.285-0.636,0.636v5.727c0,0.351,0.285,0.636,0.636,0.636s0.636-0.285,0.636-0.636 v-2.135c0.007-0.006,0.016-0.008,0.022-0.015l0.369-0.369l2.29,2.913c0.217,0.276,0.617,0.324,0.893,0.107 S34.262,26.246,34.045,25.97z"></path><linearGradient id="_rH8YBooyc-uwdwnRIye-d_esc0dlSS0IwW_gr4" x1="26.545" x2="26.545" y1="11.848" y2="61.644" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#fed100"></stop><stop offset="1" stopColor="#e38101"></stop></linearGradient><path fill="url(#_rH8YBooyc-uwdwnRIye-d_esc0dlSS0IwW_gr4)" d="M27.818,25.727h-1.909v-5.09 c0-0.351-0.285-0.636-0.636-0.636s-0.636,0.285-0.636,0.636v5.727c0,0.351,0.285,0.636,0.636,0.636h2.545 c0.351,0,0.636-0.285,0.636-0.636C28.454,26.012,28.169,25.727,27.818,25.727z"></path><linearGradient id="_rH8YBooyc-uwdwnRIye-e_esc0dlSS0IwW_gr5" x1="21.136" x2="21.136" y1="11.848" y2="61.644" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#fed100"></stop><stop offset="1" stopColor="#e38101"></stop></linearGradient><path fill="url(#_rH8YBooyc-uwdwnRIye-e_esc0dlSS0IwW_gr5)" d="M21.908,20.409 c-0.092-0.241-0.316-0.389-0.559-0.4c-0.071-0.003-0.344-0.002-0.408-0.001c-0.249,0.004-0.482,0.153-0.576,0.401l-2.05,5.727 c-0.126,0.328,0.038,0.696,0.367,0.822c0.328,0.126,0.696-0.038,0.822-0.367l0.309-0.864h2.647l0.309,0.864 c0.126,0.328,0.494,0.492,0.822,0.367c0.328-0.125,0.492-0.494,0.366-0.822L21.908,20.409z M20.269,24.454l0.868-2.426l0.868,2.426 H20.269z"></path>
                </svg>
                  <span className="px-2">Sign up with Kakao</span></button>
              </form>

            </div>
          </div>

          {/* Redirect to Login */}
          <div className="text-center mt-4">
            <p className="text-sm text-gray-700">
              Already have an account?{' '}
              <Link href={'/login'}><span className="text-black font-bold underline cursor-pointer">
                Login here
              </span></Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}


     {/* <button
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
            </button> */}

            