export default function ModelInfoCard({ modelDetails }) {
  return (
    <div className=" bg-gray-700 text-white p-6 m-6 w-full h-[300px] rounded-lg border border-gray-300 shadow-lg">

      <div className="grid grid-cols-3 gap-10">
        {Object.entries(modelDetails.modelInfo).map(([key, value]) => (
          key!=="tattooDescription"  && key!=="categories" ? (<div key={key} className="flex space-x-2 items-baseline">
            <p className="text-lg text-gray-400 capitalize">
              {key.replace(/([A-Z])/g, ' $1').toLowerCase()} :
            </p>
            <p className="font-bold text-lg text-white">{value}</p>
          </div>): null
        ))}
      </div>
    </div>
  );
}