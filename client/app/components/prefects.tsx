"use client";
import React, { useEffect, useState } from "react";

interface Prefects {
  id: number;
  name: string;
  path: string;
  role: string;
}

const PrefectCard = ({
  name,
  role,
  isHead = false,
  path,
}: {
  name: string;
  role: string;
  isHead?: boolean;
  path: string;
}) => (
  <div className="flex flex-col items-center">
    <div className="relative group">
      <div
        className={`${isHead ? "w-44 h-44" : "w-36 h-36"} rounded-full overflow-hidden border-4 border-[#F6BE00] shadow-xl transition-all duration-300`}
      >
        <img
          src={path} 
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-[#020617] text-white text-[10px] px-3 py-1 rounded-full uppercase tracking-widest border border-[#F6BE00] whitespace-nowrap">
        Prefects Guild
      </div>
    </div>
    <div className="mt-6 text-center">
      <h3
        className={`${isHead ? "text-2xl" : "text-xl"} font-bold text-[#020617] mb-1`}
      >
        {name}
      </h3>
      <p className="text-[#800000] font-semibold text-xs uppercase tracking-wider">
        {role}
      </p>
    </div>
  </div>
);

const Prefects = () => {
  const [prefects, setPrefects] = useState<Prefects[]>([]);

  useEffect(() => {
    const fetchPrefectsData = async () => {
      try {
        const response = await fetch("http://localhost:4000/api/prefects");
        if (!response.ok) {
          throw new Error(`Http ${response.status} ${response.statusText}`);
        }
        const data = await response.json();
        setPrefects(data);
      } catch (error) {
        console.error("Error fetching prefects data:", error);
      }
    };
    fetchPrefectsData();
  }, []);

  const headBoy = prefects.find((p) => p.role === "Head Prefect (Boy)");
  const headGirl = prefects.find((p) => p.role === "Head Prefect (Girl)");  

  return (
    <div className="flex flex-col items-center py-12 px-4 space-y-16">
      <div className="w-full max-w-4xl">
        <h2 className="text-center text-[#800000] font-bold uppercase tracking-[0.2em] mb-10 text-sm border-b pb-2 border-gray-200">
          Executive Leadership
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 justify-items-center">
          <PrefectCard name={headBoy?.name?? "John Doe"} path={headBoy?.path || "/no-result.jpg"} role="Head Prefect (Boy)" isHead />
          <PrefectCard name={headGirl?.name?? "Jane Smith"} path={headGirl?.path || "/no-result.jpg"} role="Head Prefect (Girl)" isHead />
        </div>
      </div>
    </div>
  );
};

export default Prefects;
