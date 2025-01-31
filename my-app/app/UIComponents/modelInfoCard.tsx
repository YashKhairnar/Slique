export default function ModelInfoCard({ modelDetails }) {
  return (
    <div className="bg-gray-700 text-white rounded-lg p-4 m-4 w-4/6  border border-gray-500 shadow-lg">
      <p className="text-center mb-6 text-sm">
        Model size information is private and only available to clients.
      </p>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {/* Gender */}
        <div>
          <p className="text-sm text-gray-300">Gender</p>
          <p className="font-bold">{modelDetails.modelInfo.gender}</p>
        </div>

        {/* Height */}
        <div>
          <p className="text-sm text-gray-300">Height (cm)</p>
          <p className="font-bold">{modelDetails.modelInfo.height}</p>
        </div>

        {/* Hair Color */}
        <div>
          <p className="text-sm text-gray-300">Hair Color</p>
          <p className="font-bold">{modelDetails.modelInfo.hairColor}</p>
        </div>

        {/* Bust */}
        <div>
          <p className="text-sm text-gray-300">Bust (cm)</p>
          <p className="font-bold">{modelDetails.modelInfo.bust}</p>
        </div>

        {/* Waist */}
        <div>
          <p className="text-sm text-gray-300">Waist (cm)</p>
          <p className="font-bold">{modelDetails.modelInfo.waist}</p>
        </div>

        {/* Hip */}
        <div>
          <p className="text-sm text-gray-300">Hips (cm)</p>
          <p className="font-bold">{modelDetails.modelInfo.hips}</p>
        </div>

        {/* Top Size */}
        <div>
          <p className="text-sm text-gray-300">Top Size</p>
          <p className="font-bold">{modelDetails.modelInfo.topSize}</p>
        </div>

        {/* Bottom Size */}
        <div>
          <p className="text-sm text-gray-300">Bottom Size</p>
          <p className="font-bold">{modelDetails.modelInfo.bottomSize}</p>
        </div>

        {/* Shoe Size */}
        <div>
          <p className="text-sm text-gray-300">Shoe Size (mm)</p>
          <p className="font-bold">{modelDetails.modelInfo.shoeSize}</p>
        </div>

        {/* Eye Color */}
        <div>
          <p className="text-sm text-gray-300">Eye Color</p>
          <p className="font-bold">{modelDetails.modelInfo.eyeColor}</p>
        </div>
      </div>
    </div>
  );
}