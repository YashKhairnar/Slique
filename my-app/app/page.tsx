// import Footer from './UIComponents/footer';
// import Navbar from './UIComponents/Navbar';

// import { useRouter } from 'next/navigation';

// export default function Home() {
//   return (
//     <div className="h-screen">
//       {/* <Navbar/>
//       <div className="relative w-100 h-4/5 bg-bg1 flex items-center justify-center">
//         <img src="/imgs/page1model.png" alt="Description" className="h-full" />
//         <p className="absolute text-white text-3xl font-bold z-10 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
//           GLÜCK: WHERE TALENT <br/> MEETS OPPORTUNITY
//         </p>
//       </div>
      
//       <div className="relative w-100 h-4/6 bg-bg1 flex flex-row items-center">
//         <img src="/imgs/page1model2.png" alt="Description" className="h-full w-1/3"/>
//         <img src="/imgs/page1model3.png" alt="Description" className="absolute left-52 h-5/6"/>
//         <div className="bg-white bg-opacity-50 h-full w-full absolute left-1/3">
//           <h1 className="absolute p-4 text-4xl top-10 font-bold">WHY GLUCK IS PERFECT FOR YOU</h1>
//           <div className="absolute p-4 top-32 left-28 text-2xl w-1/2">
//             <h3>Glück is the ultimate freelancing powerhouse—where exceptional talent meets limitless opportunities. No more searching, no more waiting—step in, take charge, and watch your success story unfold</h3>
//           </div>
//         </div>
//       </div>

      
//       <div className="relative  w-100 h-4/6 bg-bg1 flex flex-row items-center">
//         <div className="bg-white bg-opacity-50 h-full w-2/3 absolute">
//           <h1 className="absolute p-4 text-4xl top-10 left-20 font-bold">Join Us Now !!!</h1>
//           <div className="absolute p-4 top-32 left-28 text-2xl w-1/2 space-y-3">
//             <h3>Step into the world of endless opportunities with Glück—models can shine on a global stage, while clients find the perfect talent to bring their visions to life</h3>
//             <button className="bg-yellow-700 rounded-lg p-3 text-white">Join Now!</button>
//           </div>
//         </div>
//         <img src="/imgs/page1model4.png" alt="Description" className="absolute h-full w-1/3 left-2/3"/>
//         <img src="/imgs/page1model5.png" alt="Description" className="absolute h-5/6 right-60"/>
//       </div>

//       <Footer></Footer> */}
       
//     </div>
//   );
// }
import ModelCard from "./UIComponents/modelCard";
import FilterTab from "./UIComponents/filtertab";
import Navbar from "./UIComponents/Navbar";
import VerticalNavbar from "./UIComponents/verticalNavbar";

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

  const recommended_models = [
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
  ]
  
  export default function ModelList() {
    return (
      <div className="w-full flex flex-col">
        <div className="w-full fixed">
          <Navbar/>
        </div>
        <div className="flex">
              <div>

                {/* Recommended models */}
                <div className="m-4 flex flex-col">
                  <span>Recommended Models</span>
                  <div className="flex gap-4 mx-4 justify-center ">
                    {recommended_models.map((model) => (
                      <ModelCard
                        key={model.id}
                        photo={model.photo}
                        location={model.location}
                        id={model.id} // Pass the unique ID here
                      />
                    ))}
                  </div>
                </div>
                  
                {/* Featured models */}
                <div className="m-4 flex flex-col">
                  <span>Featured Models</span>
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

              </div>
              <div className="fixed right-0 top-[px] border border-l">
                <VerticalNavbar/>
              </div>
        </div>
        
        

    </div>
    );
  }