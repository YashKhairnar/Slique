export default function ModelInfoCard({ modelDetails }) {
  return (
<<<<<<< HEAD
    <div className="bg-gray-700 text-white rounded-lg p-6 m-6 w-4/6 border border-gray-500 shadow-lg">
=======
    <div className="bg-gray-700 text-white rounded-lg p-6 m-6 w-4/6 h-[300px] border border-gray-500 shadow-lg">
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8

      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {Object.entries(modelDetails.modelInfo).map(([key, value]) => (
          <div key={key}>
            <p className="text-lg text-gray-400 capitalize">
              {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
            </p>
            <p className="font-bold text-md text-white">{value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}