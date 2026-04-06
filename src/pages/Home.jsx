import Card from "../components/Card";
import { cardsData } from "../utils/cardData";
import Modal from "../components/Modal";
import { useState } from "react";


const Home = () => {

  const [open, setOpen] = useState(false);

  return (
   <div className="flex-1 bg-gray-50 p-6">

  {/* Top Row */}
  <div className="flex justify-between items-center mb-6">
    <h1>Knowledge Base</h1>

    <div className="flex items-center gap-3">
        <input
        type="text"
        placeholder="Search..."
        className="px-3 py-1 backdrop-blur-md 
             border border-gray-300 outline-none  rounded-md text-sm"
        />
        <button
  onClick={() => setOpen(true)}
  className="relative px-3 py-1 rounded-md text-white font-medium
             bg-gradient-to-r from-[#4F46E5] to-[#6366F1]
             shadow-lg shadow-indigo-500/30
             hover:shadow-indigo-500/50
             hover:scale-105
             transition-all duration-300"
              >
              + Create New
              </button>
    </div>
  </div>

  {/* 🔹 Main Container */}
  <div className="bg-white border border-gray-200 rounded-xl p-6">

    <div className="grid grid-cols-3 gap-6">
        {cardsData.map((card) => ( 
        <Card 
        key={card.id} 
        title={card.title} 
        description={card.description} 
        date={card.date} /> ))}
    </div>

  </div>
  <Modal open={open} setOpen={setOpen} />

</div>
      
  );
};

export default Home;