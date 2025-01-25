import Image from 'next/image'
import { FiDownload } from "react-icons/fi";

export default function ImageGallery({name,images,mainImage}) {
  return (
    <div className="w-100 p-4">

      <div className='flex justify-between'>
        <h2 className='font-bold text-4xl p-2'>{name}</h2>
        <div className="flex items-center space-x-1 px-2 text-sm border rounded-md text-black">
                  <FiDownload />
                  <button>Com-card</button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {/* Large image on the left */}
        <div className="col-span-1 row-span-2 bg-black">
          <Image
            src={mainImage}
            alt="Large gallery image"
            width={400}
            height={600}
            className="w-full h-full object-cover rounded-lg border shadow-lg"
          />
        </div>

        {/* 4 images on the upper right */}
        <div className="col-span-2 grid grid-cols-4 gap-4 bg-black">
          {(images || []).slice(0, 4).map((image, index) => (
            <Image
              key={`upper-${index}`}
              src={image}
              alt={`Gallery image ${index + 1}`}
              width={150}
              height={150}
              className="w-full h-full object-cover rounded-lg border shadow-lg"
            />
          ))}
        </div>

        {/* 3 images on the lower right */}
        <div className="col-span-2 grid grid-cols-3 gap-4 bg-black">
          {images.slice(4,7).map((image, index) => (
            <Image
              key={`lower-${index}`}
              src={image}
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

