'use client';
import Link from 'next/link';
import LoginBox from './LoginBox';
import { useRecoilState } from 'recoil';
import { isLogin } from '../atom';

export default function Navbar() {
  
  const handleLogin = () => {
    const [state,fn] = useRecoilState(isLogin)
    fn(!state)
  };

  return (
    <nav className="border-b sticky top-0 bg-white z-50">
      <div className='container mx-auto px-4 py-3 flex items-center justify-between'>
          <div className='flex justify-center items-center space-x-6'>
            <a href="/" className='font-bold text-2xl'>GLUCK</a>
            <Link href="/quotation" className='text-sm'>Request a Quote</Link>
            <a href="/jobsPortal" className='text-sm'>Casting Place</a>
            <a href="/" className=' text-sm'>Community</a>
            <a href="/" className='text-sm'>Message</a>
          </div>
          <div>
            <button onClick={handleLogin} className='inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-md font-bold ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent hover:text-accent-foreground px-4 py-2'>Login</button>
            <div>{isLogin && <LoginBox />}</div>
          </div>

      </div>
    </nav>
  );
}