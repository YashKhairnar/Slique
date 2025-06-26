import Link from 'next/link';

export default function Home() {
  return (
    <div className="bg-background text-white h-screen">
        <div className="py-20 text-center h-full bg-violet-100 items-center flex flex-col justify-center bg-[url('/imgs/studio.png')] bg-cover">
          <h2 className="text-5xl font-extrabold mb-4">Connect with Top Models <br/> and Casting Opportunities</h2>
          <p className="text-xl mb-6">Join Slique to discover and be discovered in the modeling industry.</p>
          <Link href="/modelPage" className="inline-block bg-black text-white px-6 py-3 rounded-md text-lg">Explore Models</Link>
        </div>

        <div id="features" className="py-10 bg-black text-white bg-cover bg-center">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <h3 className="text-xl font-semibold mb-2">Talent Discovery</h3>
              <p>Advanced search filters to find the perfect match for your casting needs.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Secure Communication</h3>
              <p>Built-in messaging system for seamless interaction between models and agencies.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Portfolio Management</h3>
              <p>Easily upload and Bzzz showcase your portfolio to attract more opportunities.</p>
            </div>
          </div>
        </div>

      <footer id="contact" className="bg-gray-400 py-6 text-center text-gray-800">
        <p>&copy; 2025 Slique Connect. All rights reserved.</p>
        <p>Contact us at <a href="mailto:info@sliqueconnect.com" className="text-black font-semibold">info@sliqueconnect.com</a></p>
      </footer>
    </div>
  );
}