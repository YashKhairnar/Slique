export default function ModelInfoCard({ modelDetails }) {
  return (
    <div className="bg-gray-200 p-4 sm:p-6 m-3 sm:m-6 w-full rounded-lg border shadow-lg">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-10 h-full overflow-y-auto">
        {Object.entries(modelDetails.modelInfo).map(([key, value]) => (
          key!=="tattooDescription"  && key!=="categories" ? (<div key={key} className="flex flex-col sm:flex-row sm:space-x-2 items-start sm:items-baseline">
            <p className="text-base sm:text-lg text-black capitalize font-medium">
              {key.replace(/([A-Z])/g, ' $1').toLowerCase()} :
            </p>
            <p className="font-bold text-base sm:text-lg text-gray-500 capitalize">{value}</p>
          </div>): null
        ))}
      </div>
    </div>
  );
}