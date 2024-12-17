import Image from 'next/image'
import { FiDownload } from "react-icons/fi";

export default function ImageGallery() {
  return (
    <div className="container w-5/6 mx-auto p-4 m-4">

      <div className='flex justify-between p-2'>
        <h2 className='font-bold text-4xl p-2'>Eva</h2>
        <div className="flex items-center space-x-1 px-2 text-sm border rounded-md text-black">
                  <FiDownload />
                  <button>Com-card</button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {/* Large image on the left */}
        <div className="col-span-1 row-span-2">
          <Image
            src="/svgs/imageHolder.png?height=600&width=400"
            alt="Large gallery image"
            width={400}
            height={600}
            className="w-full h-full object-cover rounded-lg border shadow-lg"
          />
        </div>

        {/* 4 images on the upper right */}
        <div className="col-span-2 grid grid-cols-4 gap-4">
          {[...Array(4)].map((_, index) => (
            <Image
              key={`upper-${index}`}
              src={`/svgs/imageHolder.png?height=150&width=150&text=Image${index + 1}`}
              alt={`Gallery image ${index + 1}`}
              width={150}
              height={150}
              className="w-full h-full object-cover rounded-lg border shadow-lg"
            />
          ))}
        </div>

        {/* 3 images on the lower right */}
        <div className="col-span-2 grid grid-cols-3 gap-4">
          {[...Array(3)].map((_, index) => (
            <Image
              key={`lower-${index}`}
              src={`/svgs/imageHolder.png?height=150&width=200&text=Image${index + 5}`}
              alt={`Gallery image ${index + 5}`}
              width={200}
              height={150}
              className="w-full h-full object-cover rounded-lg border shadow-lg"
            />
          ))}
        </div>
      </div>
    </div>
  )
}

