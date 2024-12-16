export default function ModelInfoCard(){
    return (
      <div className="bg-gray-700 text-white rounded-lg p-6 max-w-3xl mx-auto">
        
        <p className="text-center mb-6 text-sm">
          Model size information is private and only available to clients.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-y-6">
          {/* Gender */}
          <div>
            <p className="text-sm">Gender</p>
            <p className="font-bold">Female</p>
          </div>
  
          {/* Height */}
          <div>
            <p className="text-sm">Height (cm)</p>
            <p className="font-bold">175</p>
          </div>
  
          {/* Hair Color */}
          <div>
            <p className="text-sm">Hair Color</p>
            <p className="font-bold">Brown</p>
          </div>
  
          {/* Bust */}
          <div>
            <p className="text-sm">Bust (cm)</p>
            <p className="font-bold">83</p>
          </div>
  
          {/* Waist */}
          <div>
            <p className="text-sm">Waist (cm)</p>
            <p className="font-bold">59</p>
          </div>
  
          {/* Hip */}
          <div>
            <p className="text-sm">Hips (cm)</p>
            <p className="font-bold">88</p>
          </div>
  
          {/* Top Size */}
          <div>
            <p className="text-sm">Top Size</p>
            <p className="font-bold">Large</p>
          </div>
  
          {/* Bottom Size */}
          <div>
            <p className="text-sm">Bottom Size</p>
            <p className="font-bold">Small</p>
          </div>
  
          {/* Shoe Size */}
          <div>
            <p className="text-sm">Shoe Size (mm)</p>
            <p className="font-bold">230</p>
          </div>
  
          {/* Eye Color */}
          <div>
            <p className="text-sm">Eye Color</p>
            <p className="font-bold">Hazel</p>
          </div>
        </div>
      </div>
    );
  };