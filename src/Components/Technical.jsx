import React from 'react'

const Technical = () => {
  const apps = [
    {
      name: "Figma",
      label: "F",
      bg: "bg-[#1E1E1E]",
      text: "text-white",
    },
    {
      name: "Premiere Pro",
      label: "Pr",
      bg: "bg-[#1E1A3D]",
      text: "text-[#A78BFA]",
    },
    {
      name: "After Effects",
      label: "Ae",
      bg: "bg-[#1E1A3D]",
      text: "text-[#A78BFA]",
    },
    {
      name: "Illustrator",
      label: "Ai",
      bg: "bg-[#2B0F00]",
      text: "text-[#FF9A00]",
    },
    {
      name: "InDesign",
      label: "Id",
      bg: "bg-[#3A0019]",
      text: "text-[#FF4F9A]",
    },
    {
      name: "Photoshop",
      label: "Ps",
      bg: "bg-[#001E36]",
      text: "text-[#31A8FF]",
    },
  ];

  return (
    <div>
      <h2 className='text-xl font-bold italic'>Technical skills</h2>
      <div className="grid grid-cols-3 gap-4 p-4 rounded-xl w-fit">
        {apps.map((app, i) => (
          <div
            key={i}
            className={`w-16 h-16 rounded-xl flex items-center justify-center font-semibold text-xl ${app.bg} ${app.text} 
                        transform transition-transform duration-300 ease-in-out hover:scale-110 hover:shadow-lg cursor-pointer`}
            title={app.name}
          >
            {app.label}
          </div>
        ))}
      </div>
    </div>
  )
}

export default Technical
