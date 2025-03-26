export default function ModelInfoCard({ modelDetails }) {
  return (
    <div className=" bg-gray-700 text-white rounded-lg p-6 m-6 w-4/6 h-[300px] border border-gray-500 shadow-lg">

      <div className="grid grid-cols-3 gap-10">
        {Object.entries(modelDetails.modelInfo).map(([key, value]) => (
          <div key={key} className="flex space-x-2 items-baseline">
            <p className="text-lg text-gray-400 capitalize">
              {key.replace(/([A-Z])/g, ' $1').toLowerCase()} :
            </p>
            <p className="font-bold text-lg text-white">{value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}