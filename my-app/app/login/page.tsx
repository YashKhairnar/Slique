
const colors = {
    background : '#FFD2A0'
}
export default function Login(){
    return(
        <div className="w-full h-screen flex flex-start">
            {/* image side */}
            <div className="relative w-2/5 h-full flex flex-col">
                <img src='imgs/studio.jpg' alt="coverimg" className='h-full w-full'/>
            </div>

            {/* login side */}
            <div className="bg-[#f5f5f5] w-3/5 h-full flex flex-col p-20 justify-center">

                <h1 className="text-2xl">Gluck Connect</h1>

                <div className="w-full flex flex-col justify-between">
                    <div className="w-full flex flex-col m-10">
                      <h3 className="text-2xl font-semibold mb-4">Login</h3>
                      <p className="text-sm mb-2">Welcome Back ! Please enter your details.</p>
                    </div>
                    <div className="w-full flex flex-col space-y-4 p-4">
                        <input 
                         type="email" 
                         placeholder="Email address"
                         className="w-full py-4 px-2 text-black border border-black"
                        />
                        <input type="password"
                        placeholder="Password"
                        className="w-full py-4 px-2 bg-none text-black border border-black outline-none focus:outline-none" />
                    </div>
                    <div className="w-full flex items-center justify-center">
                        <p>Don't have an account ? <span className="font-sm underline underline-offset-2">Sign Up here</span> </p>
                    </div>
                    <div>

                    </div>
                </div>

            </div>
            
        </div>
    )
}