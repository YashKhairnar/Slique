import Image from 'next/image'

export default function ImageGallery() {
  return (
    <div className="container mx-auto p-4 m-4">
      <div className="grid grid-cols-3 gap-4">
        {/* Large image on the left */}
        <div className="col-span-1 row-span-2">
          <Image
            src="/svgs/imageHolder.png?height=600&width=400"
            alt="Large gallery image"
            width={400}
            height={600}
            className="w-full h-full object-cover rounded-lg"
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
              className="w-full h-full object-cover rounded-lg"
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
              className="w-full h-full object-cover rounded-lg"
            />
          ))}
        </div>
      </div>
    </div>
  )
}

