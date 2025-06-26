'use client'
import ModelCard from "../UIComponents/modelCard";
import VerticalNavbar from "../UIComponents/navigation/verticalNavbar";
import FilterBar from "../UIComponents/filterbar";
import { useEffect, useState } from "react";

export default function ModelList() {
  const [models, setModels] = useState([]); // Store the filtered models
  const [filteredModels, setFilteredModels] = useState([]); // Store the original list

  useEffect(() => {
    const getModels = async () => {
      try {
        const res = await fetch('/api/getAllModels');
        if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);

        const data = await res.json(); // Parse JSON response
        setModels(data.models); // Set both filtered and original model lists
        setFilteredModels(data.models);
      } catch (error) {
        console.error("Error fetching models:", error);
      }
    };

    getModels();
  }, []); // ✅ Runs only once on mount

  const handleFilter = (category) => {
    if(category==='All'){
      setFilteredModels(models)
    }
    else{
      const filteredModels  = models.filter((model) => model.modelInfo.categories.includes(category)) || models
      setFilteredModels(filteredModels);
    }
  };

  return (
    <div className="bg-gray-200 min-h-screen">
      <FilterBar handlefilter={handleFilter} /> {/* Pass filter function */}

      <VerticalNavbar />
      <div className="container mx-auto p-4">
        {/* Recommended Models Section */}
        <h2 className="my-6 text-3xl font-semibold">Recommended Models</h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {filteredModels.map((model, index) => (
            <ModelCard
              key={index}
              photo={model.mediaInfo.mainImage}
              location={`${model.basicInfo.location.city || "City"}, ${model.basicInfo.location.country || "Country"}`}
              modelId={model.userId}
            />
          ))}
        </div>

        {/* Featured Models Section */}
        <section className="mb-12">
          <h2 className="my-6 text-3xl font-semibold">Featured Models</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {filteredModels.map((model, index) => (
              <ModelCard
                key={index}
                photo={model.mediaInfo.mainImage}
                location={`${model.basicInfo.location.city || "City"}, ${model.basicInfo.location.country || "Country"}`}
                modelId={model.userId}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}