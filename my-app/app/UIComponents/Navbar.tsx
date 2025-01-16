'use client';
import Link from 'next/link';
import LoginBox from './LoginBox';

export default function Navbar() {
  return (
    <nav className="border-b sticky top-0 bg-white z-50">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex justify-center items-center space-x-6">
          <a href="/" className="font-bold text-2xl">GLUCK</a>
          <Link href="/quotation" className="text-sm">Request a Quote</Link>
          <a href="/jobsPortal" className="text-sm">Casting Place</a>
          <a href="/" className="text-sm">Community</a>
          <a href="/" className="text-sm">Message</a>
        </div>

      </div>
    </nav>
  );
}
