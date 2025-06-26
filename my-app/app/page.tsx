import Link from 'next/link';

export default function Home() {
  return (    <div className="bg-background text-white h-screen ">
        <div className="py-20 text-center h-full bg-violet-100 items-center flex flex-col justify-center bg-[url('/imgs/studio1.png')]  bg-cover bg-center ">
      <h2 className="text-[32px] sm:text-[40px] md:text-[49px] font-extrabold leading-tight mb-4">Connect with Top Models <br className="hidden sm:inline" /> and Casting Opportunities</h2>
          <p className="text-[16px] sm:text-[18px] md:text-[21.5px] font-thin mb-6 ">Join Slique to discover and be discovered in the modeling industry.</p>
          <Link href="/modelPage" className="inline-block bg-black text-white px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 md:py-3 rounded-md text-base sm:text-lg">Explore Models</Link>
        </div>


        <div id="features" className="py-6 sm:py-8 md:py-10 bg-black text-white bg-cover bg-center">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8 text-center">
            <div>
              <h3 className="text-lg sm:text-xl font-semibold mb-1 sm:mb-2">Talent Discovery</h3>
              <p className="text-sm sm:text-base">Advanced search filters to find the perfect match for your casting needs.</p>
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-semibold mb-1 sm:mb-2">Secure Communication</h3>
              <p className="text-sm sm:text-base">Built-in messaging system for seamless interaction between models and agencies.</p>
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-semibold mb-1 sm:mb-2">Portfolio Management</h3>
              <p className="text-sm sm:text-base">Easily upload and showcase your portfolio to attract more opportunities.</p>
            </div>
          </div>
        </div>      <footer id="contact" className="bg-gray-400 py-2 sm:py-2.5 md:py-3 text-center text-gray-800">
        <p className="text-xs sm:text-sm md:text-base">&copy; 2025 Slique Connect. All rights reserved.</p>
        <p className="text-xs sm:text-sm md:text-base">Contact us at <a href="mailto:info@sliqueconnect.com" className="text-black font-semibold">info@sliqueconnect.com</a></p>
      </footer>
    </div>
  );
}