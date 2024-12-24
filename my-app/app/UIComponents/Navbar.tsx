'use client';
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="w-100 bg-white w-100 mb-0">
      {/* Navigation Links */}
      <div className="mx-auto flex justify-between items-center p-4 border-b">

        <div className="mx-20 flex space-x-6 justify-start items-center">
          <Link href="/" className="text-3xl font-bold text-black flex flex-row space-x-2">
            <p>GLUCK</p>
          </Link>

          <Link href="/modelist" className="text-black">
            Request a Quote
          </Link>

          <Link href="/about" className="text-black">
            Casting Place
          </Link>

          <Link href="/about" className="text-black">
            Community
          </Link>

          <Link href="/about" className="text-black">
            Message
          </Link>
        </div>
        <Link href="/login"><button type="button" className="text-black font-large font-bold rounded-lg text-sm px-4 py-2 text-center dark:bg-logincolor">Login</button></Link>
      </div>

      {/* <div className='mx-auto border-b'>
        <div className="mx-20 p-2 flex justify-between">
            <button>Magazine</button>
            <button>Golf/Tennis</button>
            <button>Underwear/Swimwear</button>
            <button>Wedding</button>
            <button>Young Casual</button>
            <button>Street</button>
        </div>
      </div> */}
     
    </nav>
  );
}
