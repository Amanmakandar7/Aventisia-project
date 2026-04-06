import { useState } from "react";
import { SlidebarData } from "../utils/SlidebarData";


const Sidebar = () => {

  const [active, setActive ] = useState("knowledge");
  
  

  return (
    <>
    <div className="w-64 h-screen bg-white  px-4 py-6">
    
     {SlidebarData.map((section) =>(
       <div key={section.title} className="mb-6">
         <p className="text-gray-400 text-xs mb-2">
            {section.title}
          </p>

          {section.items.map((item) => {
             const Icon = item.icon;

             return(
               <div
                key={item.key}
                onClick={() => setActive(item.key)}
                className={`flex items-center gap-3 p-2 pl-4 rounded-md cursor-pointer relative
                  ${
                    active === item.key
                      ? "bg-purple-100 text-purple-600"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
              >
              
              {active === item.key && (
                  <div className="absolute left-0 top-0 h-full w-1 bg-purple-600 rounded-r"></div>
                )}

                <Icon size={18} />

                <span>{item.name}</span> 
            </div>
             )


          })}
      </div>


     ))

     }
     
      

     
      

    </div>

    </>
  );
};

export default Sidebar;