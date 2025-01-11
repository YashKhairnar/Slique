'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';


export default function Navbar() {
  const Router = useRouter()
  return (
    <nav className="border-b sticky top-0 bg-white z-50 ">
      <div className='px-4 py-3 flex items-center justify-between'>
          <div className='flex justify-center items-center space-x-6'>
            <Link href="/" className='font-bold text-2xl'>GLUCK</Link>
            <Link href="/quotation" className='text-sm'>Request Link Quote</Link>
            <Link href="/jobsPortal" className='text-sm'>Casting Place</Link>
            <Link href="/" className=' text-sm'>Community</Link>
            <Link href="/" className='text-sm'>Message</Link>
          </div>
          <button onClick={()=>(Router.push('/login'))}className='border rounded-md bg-black text-white px-4 py-2'>Login</button>
      </div>
    </nav>
  );
}