import ModelCard from "../UIComponents/modelCard";
import MessageCard from "../UIComponents/reviewCard";
import FilterTab from "../UIComponents/filtertab";

const models = [
    {
      "name": "Sophia Turner",
      "location": "New York, USA",
      "photo": "https://via.placeholder.com/150?text=Sophia+Turner"
    },
    {
      "name": "Liam Jackson",
      "location": "London, UK",
      "photo": "https://via.placeholder.com/150?text=Liam+Jackson"
    },
    {
      "name": "Aria Singh",
      "location": "Mumbai, India",
      "photo": "https://via.placeholder.com/150?text=Aria+Singh"
    },
    {
      "name": "Ethan Garcia",
      "location": "Los Angeles, USA",
      "photo": "https://via.placeholder.com/150?text=Ethan+Garcia"
    },
    {
      "name": "Emma Brown",
      "location": "Sydney, Australia",
      "photo": "https://via.placeholder.com/150?text=Emma+Brown"
    },
    {
      "name": "Noah Kim",
      "location": "Seoul, South Korea",
      "photo": "https://via.placeholder.com/150?text=Noah+Kim"
    },
    {
      "name": "Isabella Rossi",
      "location": "Rome, Italy",
      "photo": "https://via.placeholder.com/150?text=Isabella+Rossi"
    },
    {
      "name": "Lucas Martinez",
      "location": "Madrid, Spain",
      "photo": "https://via.placeholder.com/150?text=Lucas+Martinez"
    },
    {
      "name": "Mia Chen",
      "location": "Shanghai, China",
      "photo": "https://via.placeholder.com/150?text=Mia+Chen"
    },
    {
      "name": "Alexander Johnson",
      "location": "Toronto, Canada",
      "photo": "https://via.placeholder.com/150?text=Alexander+Johnson"
    }
  ]
  
export default function ModelList(){
    return(
        <div className="flex flex-col h-screen">
        <FilterTab/>
        <div className="mx-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
         {models.map((person, index) => (
            <ModelCard
              key={index}
              location={person.location}
              photo={person.photo}
            />
        ))}
        </div>
        </div>
    )
}