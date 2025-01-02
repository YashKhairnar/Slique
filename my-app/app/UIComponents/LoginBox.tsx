import Link from 'next/link';

export default function LoginBox(){
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/50"/>
                <div className="relative w-[400px] bg-white rounded-lg shadow-xl p-4 flex flex-col items-center space-y-3">
                    <h1 className="text-2xl font-bold p-4 ">Login</h1>
                    <input type="email" placeholder="email" className="m-2 p-2 w-full border rounded-lg"/>
                    <input type="password" placeholder="password" className="m-2 p-2 w-full border rounded-lg" />
                    <button className="bg-black text-white m-2 p-2 w-full border rounded-lg">Login</button>
                    <div className="relative">
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-white px-2 text-gray-500">or</span>
                        </div>
                    </div>
                    <button className="m-2 p-2 border rounded-lg w-full hover:bg-gray-200">Login with Kakao</button>
                    <button className="m-2 p-2 border rounded-lg w-full hover:bg-gray-200">Login with Naver</button>
                    <button className="m-2 p-2 border rounded-lg w-full hover:bg-gray-200">Login with Gmail</button>

                    <span className='text-sm text-gray-600 m-2 p-2'>Not a Gluck member yet?<Link href={"/"} className='text-black font-bold'> Sign Up </Link></span>
                </div>
            </div>
    )
}