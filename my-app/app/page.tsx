import Head from 'next/head';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="bg-background text-text h-screen">
        <section className="py-20 text-center h-2/5 bg-violet-100">
          <h2 className="text-4xl font-extrabold mb-4">Connect with Top Models & Casting Opportunities</h2>
          <p className="text-lg mb-6">Join Slique to discover and be discovered in the modeling industry.</p>
          <Link href="/modelPage" className="inline-block bg-black text-white px-6 py-3 rounded-md text-lg">Get Started for free</Link>
        </section>

        <section id="features" className="py-20 h-2/5 bg-primary text-white">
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
              <p>Easily upload and manage your work samples to attract potential opportunities.</p>
            </div>
          </div>
        </section>

      <footer id="contact" className="bg-gray-400 h-1/5 py-6 text-center text-gray-800">
        <p>&copy; 2025 Slique Connect. All rights reserved.</p>
        <p>Contact us at <a href="mailto:info@sliqueconnect.com" className="text-primary">info@sliqueconnect.com</a></p>
      </footer>
    </div>
  );
}