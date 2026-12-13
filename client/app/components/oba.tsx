"use client";
import React, { useEffect, useState } from "react";

const OBACard = ({
  name,
  role,
  color,
  path,
}: {
  name: string;
  role: string;
  color: string;
  path: string;
}) => (
  <div className="flex flex-col items-center group">
    <div className="relative">
      <div
        className={`w-40 h-40 rounded-full overflow-hidden border-4 ${color} shadow-xl transition-transform duration-500 group-hover:scale-105`}
      >
        <img
          src={path}
          alt={name}
          onError={(e) => {
            e.currentTarget.src = "/no-result.jpg";
          }}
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

interface Committee {
  id: number;
  name: string;
  role: string;
  path: string;
  color: string;
}

const OBA = () => {
  const [committee, setCommittee] = useState<Committee[]>([]);

  useEffect(() => {
    const fetchCommitteeData = async () => {
      try {
        const response = await fetch("http://localhost:4000/api/committee");
        if (!response.ok) {
          throw new Error(`Http ${response.status} ${response.statusText}`);
        }
        const data: Omit<Committee, "color">[] = await response.json();
        const committeeWithColours = data.map((m) => {
          let color = "border-gray-300";
          if (m.role === "President") {
            color = "border-[#F6BE00]";
          } else if (m.role === "Vice President") {
            color = "border-gray-400";
          }
          return { ...m, color };
        });
        setCommittee(committeeWithColours);
      } catch (error) {
        console.error("Error fetching committee data:", error);
      }
    };
    fetchCommitteeData();
  }, []);

  return (
    <div className="flex flex-col items-center py-12 px-4">
      <div className="w-full max-w-4xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-16 gap-x-12 justify-items-center">
          {committee.map((member) => (
            <OBACard
              key={member.id}
              name={member.name}
              role={member.role}
              color={member.color}
              path={member.path || "/no-result.jpg"}
            />
          ))}
        </div>
      </div>

      <div className="mt-20 w-full max-w-2xl text-center p-8 bg-[#f3f4f6] rounded-2xl border-t-4 border-[#F6BE00]">
        <p className="text-gray-600 text-sm leading-relaxed italic">
          &quot;The Old Boys&apos; Association of Lumbini College stands as a
          pillar of support, bridging the glorious past of our alma mater with
          its promising future.&quot;
        </p>
      </div>
    </div>
  );
};

export default OBA;
