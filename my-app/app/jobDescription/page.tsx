'use client';
import Navbar from '@/app/UIComponents/Navbar';
import { useRouter, useSearchParams } from 'next/navigation';

export default function JobDescription() {
    const searchParams = useSearchParams()
 
    const id = searchParams.get('id')

  return (
    <>
    <Navbar/>
    
    </>
  );
}
