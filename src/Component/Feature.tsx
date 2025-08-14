import React, { useContext } from "react";
import { myContext } from "./theme";


const Feature: React.FC = () => {
 
    const {bg} = useContext(myContext)
   
   
        return (
          <div
            className={`w-full h-[560px] flex items-center justify-center 
             ${bg ? " bg-black text-white" : "bg-white text-black"}`}
            
          >
            <div
              className={`w-[300px] h-[300px] rounded-[20px] flex items-center justify-center 
              ${bg ? " bg-white text-black " :  "bg-black text-white"} `}
            >
              Features Page
            </div>
          </div>
        );
};

export default Feature;
