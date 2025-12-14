import React from "react";

const Softskill = () => {
  return (
    <div className="mt-20">
      <h2 className="text-xl font-bold italic">Soft skill</h2>
      <div className="flex gap-10 mt-5 items-stretch">
        <ul className="space-y-2">
          <li>Teamwork</li>
          <li>Communication</li>
        </ul>
        <div className="w-[1.5px] bg-white/40"></div>
        <ul className="space-y-2">
          <li>Critical Thinking</li>
          <li>Time Management</li>
        </ul>

      </div>
    </div>
  );
};

export default Softskill;
