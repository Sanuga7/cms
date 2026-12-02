"use client";

import React, { useState, useEffect, Suspense } from "react";
import { faHouse, faXmark, faCalendarDays } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const milestones = [
  {
    year: "1929",
    title: "The Founding Era",
    shortDesc: "Established as Havelock Town Junior Mixed School with 114 students.",
    longDesc: "Founded on February 18, 1929, the school began in a single building made of wooden planks on Skelton Road. Under the leadership of the first principal, Mr. D.R. Balasooriya, and just three teachers, the institution set out to provide quality education despite lacking permanent infrastructure.",
    stats: { students: "114", teachers: "3", principal: "D.R. Balasooriya" }
  },
  {
    year: "1932",
    title: "Expansion & Growth",
    shortDesc: "The introduction of the first male student and the move toward modern schooling.",
    longDesc: "While originally designated as a mixed school, only girls attended for the first three years. In 1932, the enrollment of the first boy marked a significant shift in the school's demographic, beginning its journey as a truly co-educational institution in Colombo.",
    stats: { students: "250+", boys: "First enrolled", era: "Early growth" }
  },
  {
    year: "2009",
    title: "National School Status",
    shortDesc: "Recognition of excellence by the Ministry of Education.",
    longDesc: "A defining moment in the school's history occurred in 2009 when it was officially upgraded to National School status. This recognized decades of academic achievement and sporting prowess, placing Lumbini among the elite educational institutions in Sri Lanka.",
    stats: { status: "National School", recognition: "Highest Tier", impact: "Provincial to National" }
  },
  {
    year: "2010",
    title: "Campus Reorganization",
    shortDesc: "Relocation of the Primary section to Wellawatte.",
    longDesc: "To accommodate the rapidly growing student body, the Primary section (Grades 1-5) was moved to a new campus in Wellawatte. This move involved merging with Wellawatte Maha Vidyalaya, allowing the original Skelton Road premises to focus on secondary and advanced education.",
    stats: { location: "Wellawatte", grades: "1-5", focus: "Primary Excellence" }
  },
  {
    year: "2014",
    title: "Modern Infrastructure",
    shortDesc: "Inauguration of the state-of-the-art Sports Complex.",
    longDesc: "On June 2, 2014, President Mahinda Rajapaksa inaugurated the massive school sports complex. Facilitated by notable alumnus Bandula Gunawardane, the complex includes a gym, tennis courts, and high-performance training facilities for 'All Lumbinians'.",
    stats: { facility: "Sports Complex", alumni: "Bandula Gunawardane", opened: "June 2" }
  }
];

const HistoryContent = () => {
  const [selectedMilestone, setSelectedMilestone] = useState<typeof milestones[0] | null>(null);

  useEffect(() => {
    if (selectedMilestone) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "auto";
  }, [selectedMilestone]);

  return (
    <div className="bg-[#020617] min-h-screen font-sans text-white pb-20">
      <div className="max-w-7xl mx-auto px-6 pt-12">
        <nav className="flex mb-8" aria-label="Breadcrumb">
          <ol className="inline-flex items-center space-x-2">
            <li className="flex items-center">
              <a href="/" className="text-gray-400 hover:text-[#F6BE00] text-sm">
                <FontAwesomeIcon icon={faHouse} className="mr-2" /> Home
              </a>
            </li>
            <li className="flex items-center text-gray-400 text-sm">
              <span className="mx-2">/</span> History
            </li>
          </ol>
        </nav>

        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter italic">
            Our Proud <span className="text-[#F6BE00]">Heritage</span>
          </h1>
          <div className="w-24 h-1 bg-[#F6BE00] mx-auto mt-4"></div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 relative">
        <div className="absolute left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-[#F6BE00] via-gray-700 to-transparent hidden md:block"></div>

        <div className="space-y-16">
          {milestones.map((m, i) => (
            <div key={m.year} className={`relative flex flex-col md:flex-row items-center ${i % 2 !== 0 ? "md:flex-row-reverse" : ""}`}>
              <div className="hidden md:block absolute left-1/2 -translate-x-1/2 w-4 h-4 bg-[#020617] border-2 border-[#F6BE00] rounded-full z-10"></div>
              
              <div className="w-full md:w-[45%]">
                <div className="bg-[#0f172a] p-8 rounded-2xl border border-gray-800 hover:border-[#F6BE00] transition-all duration-300 group shadow-2xl relative">
                  <div className="inline-flex items-center px-3 py-1 rounded-md bg-[#F6BE00]/10 border border-[#F6BE00]/20 text-[#F6BE00] text-xs font-bold mb-4">
                    <FontAwesomeIcon icon={faCalendarDays} className="mr-2" />
                    {m.year}
                  </div>

                  <h3 className="text-white text-xl font-bold uppercase tracking-widest mb-3 group-hover:text-[#F6BE00] transition-colors">
                    {m.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-6">
                    {m.shortDesc}
                  </p>
                  <button 
                    onClick={() => setSelectedMilestone(m)}
                    className="px-6 py-2 bg-white/5 border border-white/10 rounded-full text-[10px] uppercase font-bold tracking-widest hover:bg-[#F6BE00] hover:text-[#020617] transition-all"
                  >
                    Discover More
                  </button>
                </div>
              </div>
              <div className="md:w-[10%]"></div>
              <div className="hidden md:block w-[45%]"></div>
            </div>
          ))}
        </div>
      </div>

      {selectedMilestone && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-[#020617]/95 backdrop-blur-md" 
            onClick={() => setSelectedMilestone(null)}
          ></div>
          
          <div className="relative bg-[#0f172a] w-full max-w-2xl rounded-3xl border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden animate-in fade-in zoom-in duration-300">
            <button 
              onClick={() => setSelectedMilestone(null)}
              className="absolute top-6 right-6 text-gray-400 hover:text-white transition-colors"
            >
              <FontAwesomeIcon icon={faXmark} size="lg" />
            </button>

            <div className="p-8 md:p-12">
              <div className="flex items-center gap-4 mb-6">
                <span className="text-5xl font-black text-[#F6BE00]">{selectedMilestone.year}</span>
                <div className="h-10 w-px bg-gray-700"></div>
                <h2 className="text-2xl font-bold uppercase">{selectedMilestone.title}</h2>
              </div>

              <p className="text-gray-300 leading-relaxed mb-10 text-lg italic">
                "{selectedMilestone.longDesc}"
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {Object.entries(selectedMilestone.stats).map(([key, value]) => (
                  <div key={key} className="bg-white/5 p-4 rounded-xl border border-white/5">
                    <p className="text-[10px] uppercase text-gray-500 font-bold mb-1 tracking-widest">{key}</p>
                    <p className="text-sm font-semibold text-[#F6BE00]">{value}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-[#F6BE00] py-3 text-center">
              <p className="text-[#020617] text-[10px] font-black uppercase tracking-[0.3em]">
                Lumbini College Historical Record
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default function HistoryPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#020617] flex items-center justify-center text-white">Loading History...</div>}>
      <HistoryContent />
    </Suspense>
  );
}