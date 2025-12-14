import React from "react";

const Skillset = () => {
  return (
    <div className="mt-10">
      <h2 className="text-xl font-bold italic">Skill set</h2>
      <div className="flex gap-10 mt-5">  
        <ul className="space-y-2">
          <li>User research</li>
          <li>Wireframing</li>
          <li>Brainstorming</li>
        </ul>    
        <div className="w-px bg-white/40"></div>
        <ul className="space-y-2">
          <li>Web design</li>
          <li>App design</li>
          <li>Prototyping</li>
        </ul>

      </div>
    </div>
  );
};

export default Skillset;
