import Image from 'next/image';

const ProfileCard = () => {
  return (
    <div className="bg-white rounded-lg p-4 flex w-full gap-3">
      <div className="w-1/5">
        <div className="aspect-[3/4] relative rounded-lg overflow-hidden bg-gray-100">
          <Image
            alt="Stefan"
            loading="lazy"
            decoding="async"
            src="/placeholder.svg"
            layout="fill"
            className="object-cover"
          />
        </div>
      </div>

      <div className="w-3/5">
        <div className="bg-gray-800 text-white rounded-lg p-4 h-full">
          <div className="grid grid-cols-3 gap-4">
            <div>
              <p className="text-sm text-gray-400">gender</p>
              <p>female</p>
            </div>
            <div>
              <p className="text-sm text-gray-400">height</p>
              <p>175</p>
            </div>
            <div>
              <p className="text-sm text-gray-400">hairColor</p>
              <p>brown</p>
            </div>
            <div>
              <p className="text-sm text-gray-400">bust</p>
              <p>83</p>
            </div>
            <div>
              <p className="text-sm text-gray-400">waist</p>
              <p>59</p>
            </div>
            <div>
              <p className="text-sm text-gray-400">hips</p>
              <p>88</p>
            </div>
            <div>
              <p className="text-sm text-gray-400">topSize</p>
              <p>Large</p>
            </div>
            <div>
              <p className="text-sm text-gray-400">bottomSize</p>
              <p>Small</p>
            </div>
            <div>
              <p className="text-sm text-gray-400">shoeSize</p>
              <p>230</p>
            </div>
            <div>
              <p className="text-sm text-gray-400">eyeColor</p>
              <p>Hazel</p>
            </div>
          </div>
        </div>
      </div>

      <div className="w-1/5 space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-xl font-medium">Stefan</h3>
          <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground h-10 w-10">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-heart h-5 w-5 text-black"
            >
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
            </svg>
          </button>
        </div>
        <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-10 px-4 py-2 w-full bg-[#2DD4BF] hover:bg-[#14B8A6] text-white">
          Hire
        </button>
        <div className="flex items-center gap-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-map-pin h-4 w-4 text-gray-500"
          >
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
            <circle cx="12" cy="10" r="3"></circle>
          </svg>
          <span className="text-sm text-gray-500">Seoul, South Korea</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-500">employment</span>
          <span className="font-medium">46 times</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-500">review</span>
          <div className="flex items-center gap-1">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-star h-4 w-4 fill-yellow-400 text-yellow-400"
            >
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
            </svg>
            <span className="font-medium">5.0</span>
          </div>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-500">Modeling experience</span>
          <span className="font-medium">5 years</span>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;