import Footer from './UIComponents/footer';
import Navbar from './UIComponents/Navbar';

export default function Home() {
  return (
    <div className="h-screen">
      <Navbar/>
      <div className="relative mx-4 w-100 h-4/5 bg-bg1 flex items-center justify-center">
        <img src="/imgs/page1model.png" alt="Description" className="h-full" />
        <p className="absolute text-white text-3xl font-bold z-10 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          GLÜCK: WHERE TALENT <br/> MEETS OPPORTUNITY
        </p>
      </div>
      
      <div className="relative mx-4 w-100 h-4/6 bg-bg1 flex flex-row items-center">
        <img src="/imgs/page1model2.png" alt="Description" className="h-full w-1/3"/>
        <img src="/imgs/page1model3.png" alt="Description" className="absolute left-52 h-5/6"/>
        <div className="bg-white bg-opacity-50 h-full w-full absolute left-1/3">
          <h1 className="absolute p-4 text-4xl top-10 font-bold">WHY GLUCK IS PERFECT FOR YOU</h1>
          <div className="absolute p-4 top-32 left-28 text-2xl w-1/2">
            <h3>Glück is the ultimate freelancing powerhouse—where exceptional talent meets limitless opportunities. No more searching, no more waiting—step in, take charge, and watch your success story unfold</h3>
          </div>
        </div>
      </div>

      
      <div className="relative mx-4  w-100 h-4/6 bg-bg1 flex flex-row items-center">
        <div className="bg-white bg-opacity-50 h-full w-2/3 absolute">
          <h1 className="absolute p-4 text-4xl top-10 left-20 font-bold">Join Us Now !!!</h1>
          <div className="absolute p-4 top-32 left-28 text-2xl w-1/2 space-y-3">
            <h3>Step into the world of endless opportunities with Glück—models can shine on a global stage, while clients find the perfect talent to bring their visions to life</h3>
            <button className="bg-yellow-700 rounded-lg p-3 text-white">Join Now!</button>
          </div>
        </div>
        <img src="/imgs/page1model4.png" alt="Description" className="absolute h-full w-1/3 left-2/3"/>
        <img src="/imgs/page1model5.png" alt="Description" className="absolute h-5/6 right-60"/>
      </div>

      <Footer></Footer>
    </div>
  );
}

