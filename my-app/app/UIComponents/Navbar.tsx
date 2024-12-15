'use client';
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-navbar border border-gray-600 w-100 m-4 mb-0">
      <div className="max-w-screen-xl mx-auto flex justify-between items-center p-4">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-gray-900 dark:text-white flex flex-row space-x-2">
          <p>GLUCK</p>
          <p className='font-tangerine'>Connect</p>
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex space-x-6 justify-center items-center">
          <Link href="/modelist" className="text-white">
            Models
          </Link>
          <Link href="/about" className="text-white">
            About
          </Link>
          <Link href="/login"><button type="button" className="text-white  hover:bg-yellow-900  font-medium rounded-lg text-sm px-4 py-2 text-center dark:bg-logincolor">Login</button></Link>
        </div>

        {/* Mobile Menu
        <button
          className="md:hidden text-gray-900 dark:text-white hover:text-blue-600 focus:outline-none"
        >
          ☰
        </button> */}
      </div>
    </nav>
  );
}
