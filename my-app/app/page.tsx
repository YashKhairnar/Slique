import ModelCard from "./UIComponents/modelCard";
import Navbar from "./UIComponents/Navbar";
import VerticalNavbar from "./UIComponents/verticalNavbar";
import FilterBar from "./UIComponents/filterbar";
import { SessionProvider } from "next-auth/react";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient()
//fetch the models from the model data
const models = await prisma.model.findMany()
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
      <>
       <SessionProvider>
        <Navbar/>
       </SessionProvider>
       <FilterBar/>
       <VerticalNavbar/>
       <div className="container mx-auto p-4">
        {/* RECOMMENDED MODELS SECTION */}
         <section className="mb-12"></section>
           <h2 className="mb-6 text-xl font-semibold">Recommeded Models</h2>
           <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
           {recommended_models.map((model) => (
                          <ModelCard
                           key={model.id}
                           photo={model.photo}
                           location={model.location}
                           id={model.id} // Pass the unique ID here
                         />
                       ))}
           </div>

          {/* fEATURED MODELS SECTION */}
         <section className="mb-12"></section>
           <h2 className="mb-6 text-xl font-semibold">Featured Models</h2>
           <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
           {models.map((model) => (
                          <ModelCard
                           key={model.id}
                           photo={model.mediaInfo.mainImage}
                           location={`${model.basicInfo.location.city || "city"}, ${model.basicInfo.location.country||"country"}`}
                          //  id={model.id} // Pass the unique ID here
                         />
                       ))}
           </div>
         </div>

    </>    
    );
  }


//   {
//     "model": {
//         "id": "cm64xf82k000rd97tb6r7il06",
//         "userId": "cm64xdn8p000od97t70f919wt",
//         "basicInfo": {
//             "lastname": "khairnar",
//             "location": {
//                 "city": "",
//                 "country": ""
//             },
//             "firstname": "yash",
//             "languages": [
//                 {
//                     "id": 1737370253947,
//                     "level": "Beginner",
//                     "language": "english"
//                 }
//             ],
//             "messengers": [
//                 {
//                     "id": 1737370253947,
//                     "messenger": "ddd"
//                 }
//             ],
//             "nationalities": [
//                 {
//                     "id": 1737370253947,
//                     "nationality": "India"
//                 }
//             ],
//             "socialAccounts": [
//                 {
//                     "id": 1737370253947,
//                     "account": "ddd"
//                 }
//             ]
//         },
//         "agencyInfo": {
//             "govId": "ddd",
//             "idUpload": {},
//             "visaType": "Type 2",
//             "hasAgency": false,
//             "isCitizen": false,
//             "agencyName": "",
//             "contractEndDate": "",
//             "contractStartDate": ""
//         },
//         "modelInfo": {
//             "bust": "11",
//             "hips": "11",
//             "waist": "11",
//             "height": "11",
//             "tattoos": "No",
//             "topSize": "11",
//             "eyeColor": "#e5e4e2",
//             "shoeSize": "8",
//             "hairColor": "black",
//             "bottomSize": "11",
//             "tattooDescription": ""
//         },
//         "pricingInfo": {},
//         "mediaInfo": {
//             "videos": [],
//             "mainImage": null,
//             "videoMode": "direct",
//             "mainImageMode": "direct",
//             "detailedImages": [],
//             "detailedImageMode": "direct"
//         },
//         "workInfo": [
//             {
//                 "id": 1,
//                 "role": "",
//                 "year": "",
//                 "title": "",
//                 "company": "",
//                 "location": "",
//                 "contentType": ""
//             }
//         ],
//         "eduInfo": [
//             {
//                 "degree": "",
//                 "toYear": "",
//                 "fromYear": "",
//                 "schoolName": "",
//                 "fieldOfStudy": "",
//                 "schoolLocation": ""
//             }
//         ],
//         "skillInfo": [
//             ""
//         ]
//     },
//     "updatedUser": {
//         "id": "cm64xdn8p000od97t70f919wt",
//         "type": "model",
//         "name": "Yash Khairnar",
//         "email": "yashkvk7@gmail.com",
//         "emailVerified": null,
//         "image": "https://lh3.googleusercontent.com/a/ACg8ocK2dP69VVfC1HGUWJrGUd6IsuLq7UrwbIpMOZDWJU6paZmuc_Jt=s96-c",
//         "password": null,
//         "createdAt": "2025-01-20T10:50:32.810Z",
//         "updatedAt": "2025-01-20T10:51:46.463Z"
//     }
// }