import ModelCard from "../UIComponents/modelCard";
import MessageCard from "../UIComponents/reviewCard";
import FilterTab from "../UIComponents/filtertab";

const models = [
    {
      "id": 1,
      "name": "Sophia Turner",
      "location": "New York, USA",
      "photo": "https://via.placeholder.com/150?text=Sophia+Turner"
    },
    {
      "id": 2,
      "name": "Liam Jackson",
      "location": "London, UK",
      "photo": "https://via.placeholder.com/150?text=Liam+Jackson"
    },
    {
      "id": 3,
      "name": "Aria Singh",
      "location": "Mumbai, India",
      "photo": "https://via.placeholder.com/150?text=Aria+Singh"
    },
    {
      "id": 4,
      "name": "Ethan Garcia",
      "location": "Los Angeles, USA",
      "photo": "https://via.placeholder.com/150?text=Ethan+Garcia"
    },
    {
      "id": 5,
      "name": "Emma Brown",
      "location": "Sydney, Australia",
      "photo": "https://via.placeholder.com/150?text=Emma+Brown"
    },
    {
      "id": 6,
      "name": "Noah Kim",
      "location": "Seoul, South Korea",
      "photo": "https://via.placeholder.com/150?text=Noah+Kim"
    },
    {
      "id": 7,
      "name": "Isabella Rossi",
      "location": "Rome, Italy",
      "photo": "https://via.placeholder.com/150?text=Isabella+Rossi"
    },
    {
      "id": 8,
      "name": "Lucas Martinez",
      "location": "Madrid, Spain",
      "photo": "https://via.placeholder.com/150?text=Lucas+Martinez"
    },
    {
      "id": 9,
      "name": "Mia Chen",
      "location": "Shanghai, China",
      "photo": "https://via.placeholder.com/150?text=Mia+Chen"
    },
    {
      "id": 10,
      "name": "Alexander Johnson",
      "location": "Toronto, Canada",
      "photo": "https://via.placeholder.com/150?text=Alexander+Johnson"
    }
  ]
  
  export default function ModelList() {
    return (
      <div>
        <FilterTab/>
        <div className="flex flex-wrap gap-4 mx-4">
          {models.map((model) => (
            <ModelCard
              key={model.id}
              photo={model.photo}
              location={model.location}
              id={model.id} // Pass the unique ID here
            />
          ))}
        </div>

    </div>
    );
  }