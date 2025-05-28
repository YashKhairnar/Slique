export default function ModelInfoCard({ modelDetails }) {
  return (
    <div className=" bg-violet-100 p-6 m-6 w-full h-[300px] rounded-lg border shadow-lg">
      <div className="grid grid-cols-3 gap-10">
        {Object.entries(modelDetails.modelInfo).map(([key, value]) => (
          key!=="tattooDescription"  && key!=="categories" ? (<div key={key} className="flex space-x-2 items-baseline">
            <p className="text-lg text-black capitalize font-medium">
              {key.replace(/([A-Z])/g, ' $1').toLowerCase()} :
            </p>
            <p className="font-bold text-lg text-primary capitalize">{value}</p>
          </div>): null
        ))}
      </div>
    </div>
  );
}