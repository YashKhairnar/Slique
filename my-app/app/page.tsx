// app/page.tsx
import ModelCard from "./UIComponents/modelCard";
import Navbar from "./UIComponents/navigation/Navbar";
import VerticalNavbar from "./UIComponents/navigation/verticalNavbar";
import FilterBar from "./UIComponents/filterbar";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function getModels() {
  try {
    return await prisma.model.findMany();
  } catch (error) {
    console.error("Error fetching models:", error);
    return [];
  }
}

export default async function ModelList() {
  const models = await getModels();
 
  return (
    <div className="bg-white min-h-screen">
      <Navbar/>
      <FilterBar />
      <VerticalNavbar />
      <div className="container mx-auto p-4">
        {/* Recommended Models Section */}
<<<<<<< HEAD
        <h2 className="mb-6 text-xl font-semibold">Recommended Models</h2>
=======
        <h2 className="my-6 text-3xl font-semibold">Recommended Models</h2>
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {models.map((model,index) => (
            <ModelCard
              key={index}
              photo={model.mediaInfo.mainImage}
              location={`${model.basicInfo.location.city || "City"}, ${model.basicInfo.location.country || "Country"}`}
              userId={model.userId}
            />
          ))}
        </div>

        {/* Featured Models Section */}
        <section className="mb-12">
<<<<<<< HEAD
          <h2 className="mb-6 text-xl font-semibold">Featured Models</h2>
=======
          <h2 className="my-6 text-3xl font-semibold">Featured Models</h2>
>>>>>>> f4ab155f1f5b98a62953d139bc79cfb35d2c8cd8
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {models.map((model, index) => (
              <ModelCard
                key={index}
                photo={model.mediaInfo.mainImage}
                location={`${model.basicInfo.location.city || "City"}, ${model.basicInfo.location.country || "Country"}`}
                userId={model.userId} 
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}