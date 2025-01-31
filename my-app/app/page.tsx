// app/page.tsx
import ModelCard from "./UIComponents/modelCard";
import Navbar from "./UIComponents/navigation/Navbar";
import VerticalNavbar from "./UIComponents/navigation/verticalNavbar";
import FilterBar from "./UIComponents/filterbar";
import { PrismaClient } from "@prisma/client";
import { SessionProvider } from "next-auth/react";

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
    <div className="bg-zinc-200 min-h-screen">
      <SessionProvider>
        <Navbar/>
      </SessionProvider>
      <FilterBar />
      <VerticalNavbar />
      <div className="container mx-auto p-4">
        {/* Recommended Models Section */}
        <h2 className="mb-6 text-xl font-semibold">Recommended Models</h2>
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
          <h2 className="mb-6 text-xl font-semibold">Featured Models</h2>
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