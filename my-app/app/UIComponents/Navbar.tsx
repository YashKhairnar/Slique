import Link from "next/link";
import {auth} from "../auth"
import { signOut } from '../auth';
import { Avatar } from '@nextui-org/avatar';
import { IoIosNotificationsOutline } from "react-icons/io";
import { CiHeart } from "react-icons/ci";

export default async function Navbar() {
  const session = await auth()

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
          {!session?.user ? (
            <Link href={'/login'}><button className='border rounded-md bg-black text-white px-4 py-2'>Login</button></Link>
            ):(
              <div className="flex space-x-10">

                <button>
                  <IoIosNotificationsOutline size={24}/>
                </button>

                <button>
                  <CiHeart size={24} />
                </button>

                <div onClick={async()=>{
                  "use server"
                  await signOut()
                  }} role="button"
                  tabIndex={0}
                  className="bg-black text-white text-xl border rounded-full w-[40px] h-[40px] flex items-center justify-center cursor-pointer">{session.user.name[0]}</div>
              </div>
            )
          }
      </div>
    </nav>
  );
}