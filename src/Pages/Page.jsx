import React from "react";

const Page = () => {
  const contacts = [
    {
      icon: "ri-google-fill",
      text: "sahoosasmita5420@gmail.com",
      url: "mailto:sahoosasmita5420@gmail.com",
    },
    {
      icon: "ri-phone-fill",
      text: "0397 166 247",
      url: "tel:0397166247",
    },
    {
      icon: "ri-linkedin-fill",
      text: "linkedin.com/in/sasmitasahooss",
      url: "https://linkedin.com/in/sasmitasahooss",
    },
    {
      icon: "ri-github-fill",
      text: "github.com/sasmitasahooss",
      url: "https://github.com/sasmitasahooss",
    },
  ];
  return (
    <>
      <div className="w-[50%] ">
        <div className="left h-[60%]  mt-20">
          <h1 className="bg-[#644ab8] text-white text-3xl font-bold h-10 w-full 
               flex items-center justify-end pr-10 rounded-r-3xl
               transition-transform duration-500 ease-out
               hover:scale-105 hover:rotate-1 hover:shadow-xl hover:translate-x-2">
            About Me
          </h1>
          <p className="text-white mt-10 ml-40 transition-all duration-500 ease-in-out
              hover:scale-105 hover:text-purple-300 hover:translate-x-2 hover:shadow-lg">
            “Hi, <br />
            I’m Sasmita, a passionate MERN stack developer who loves building
            responsive, user-friendly web applications with clean code, modern
            UI, and strong problem-solving skills.”
          </p>
        </div>
        <>
          <h3 className="text-white ml-40 mt-5 text-3xl font-bold italic">
            Contact
          </h3>
          <div className="grid grid-cols-2 gap-2 mt-5 ml-40 w-[85%]">
            {contacts.map((contacts, idx) => {
              return (
                <div
                  key={idx}
                  className="flex items-center gap-2 text-white mb-2"
                >
                  <div className="w-5 h-5 flex items-center justify-center text-white bg-[#644ab8] rounded-full">
                    <i className={`${contacts.icon} text-sm`}></i>
                  </div>
                  <a
                    href={contacts.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    {contacts.text}
                  </a>
                </div>
              );
            })}
          </div>
        </>
      </div>
    </>
  );
};

export default Page;
