import React from "react";
import photo from "../assets/photo.png";
import DecorativeCurve from "../Components/DecorativeCurve";
const Photo = () => {
  return (
    <div className="right relative">
      <DecorativeCurve
        className="absolute top-0 right-0 w-2/3 h-2/3 opacity-50 z-0"
        color="#644ab8"
        strokeWidth="0.5"
      />
      <DecorativeCurve
        className="absolute bottom-0 left-0 w-1/3 h-1/2 opacity-50 transform rotate-180 z-0"
        color="#56a9bf"
        strokeWidth="0.5"
      />
             {" "}
      <div className="relative mt-20 ml-40 h-[70%] w-45 rounded-[110px] border-2 border-[#644ab8] z-10">
                   {" "}
        <div className="absolute mt-2 bg-[#56a9bf] h-full w-full ml-2 object-cover rounded-[100px] overflow-hidden">
                         {" "}
          <img src={photo} className="w-full h-full object-cover" alt="" />     
               {" "}
        </div>
               {" "}
      </div>
           {" "}
    </div>
  );
};

export default Photo;
