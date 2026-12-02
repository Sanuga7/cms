import React from "react";

const OBACard = ({ name, role, color }: { name: string; role: string; color: string }) => (
  <div className="flex flex-col items-center group">
    <div className="relative">
      <div className={`w-40 h-40 rounded-full overflow-hidden border-4 ${color} shadow-xl transition-transform duration-500 group-hover:scale-105`}>
        <img
          src="/no-result.jpg"
          alt={name}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-[#020617] text-white text-[9px] px-4 py-1 rounded-full uppercase tracking-[0.2em] border border-[#F6BE00] whitespace-nowrap shadow-lg">
        OBA Executive
      </div>
    </div>
    <div className="mt-6 text-center">
      <h3 className="text-xl font-bold text-[#020617]">{name}</h3>
      <p className="text-[#800000] font-bold text-xs uppercase tracking-widest mt-1">
        {role}
      </p>
    </div>
  </div>
);

const OBA = () => {
  const committee = [
    { name: "Mr. Sunil Perera", role: "President", color: "border-[#F6BE00]" },
    { name: "Mr. Amal Silva", role: "Vice President", color: "border-gray-400" },
    { name: "Mr. Kamal Gunawardena", role: "Secretary", color: "border-gray-300" },
    { name: "Mr. Nimal Siriwardena", role: "Treasurer", color: "border-gray-300" },
  ];

  return (
    <div className="flex flex-col items-center py-12 px-4">
      <div className="w-full max-w-4xl">


        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-16 gap-x-12 justify-items-center">
          {committee.map((member, index) => (
            <OBACard 
              key={index} 
              name={member.name} 
              role={member.role} 
              color={member.color} 
            />
          ))}
        </div>
      </div>

      <div className="mt-20 w-full max-w-2xl text-center p-8 bg-[#f3f4f6] rounded-2xl border-t-4 border-[#F6BE00]">
        <p className="text-gray-600 text-sm leading-relaxed italic">
          "The Old Boys' Association of Lumbini College stands as a pillar of support, 
          bridging the glorious past of our alma mater with its promising future."
        </p>
      </div>
    </div>
  );
};

export default OBA;