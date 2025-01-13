'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';


export default function Navbar() {
<<<<<<< HEAD

=======
  const Router = useRouter()
>>>>>>> d63c836246244fd1a8bb931cff673198ddff4ec6
  return (
    <nav className="border-b sticky top-0 bg-white z-50 ">
      <div className='px-4 py-3 flex items-center justify-between'>
          <div className='flex justify-center items-center space-x-6'>
            <a href="/" className='font-bold text-2xl'>GLUCK</a>
            <Link href="/quotation" className='text-sm'>Request a Quote</Link>
            <a href="/jobsPortal" className='text-sm'>Casting Place</a>
            <a href="/" className=' text-sm'>Community</a>
            <a href="/message" className='text-sm'>Message</a>
          </div>
          <button onClick={()=>(Router.push('/login'))}className='border rounded-md bg-black text-white px-4 py-2'>Login</button>
      </div>
    </nav>
  );
}