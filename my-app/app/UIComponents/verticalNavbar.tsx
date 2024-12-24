// components/VerticalNavbar.js
import Link from 'next/link';

const VerticalNavbar = () => {
  return (
    <div className="w-20 h-screen bg-white text-black">
    
      <ul className="mt-4 space-y-2">
        <li>
          <Link href="#section1" className="block px-4 py-2 hover:bg-gray-700">
            Section 1
          </Link>
        </li>
        <li>
          <Link href="#section2" className="block px-4 py-2 hover:bg-gray-700">
            Section 2
          </Link>
        </li>
        <li>
          <Link href="#section3" className="block px-4 py-2 hover:bg-gray-700">
            Section 3
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default VerticalNavbar;
