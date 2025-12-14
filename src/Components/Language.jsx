import React from "react";

const Language = () => {
  return (
    <div className="mt-10">
      <h2 className="text-xl font-bold italic">Language</h2>

      <div className="flex gap-10 mt-5 items-stretch">
        
        {/* Left */}
        <ul>
          <li>English</li>
        </ul>

        {/* Vertical line */}
        <div className="w-[1.5px] bg-white/40"></div>

        {/* Right */}
        <ul>
          <li>Japanese (Pre-intermediate)</li>
        </ul>

      </div>
    </div>
  );
};

export default Language;
