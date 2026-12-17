"use client";
import React, { useEffect, useState } from 'react';
import Image from 'next/image';

interface Sport {
  id: number;
  title: string;
  description: string;
  mic: string;
  statusId: number;
  status: { status: string };
  imageId: number;
  image: { path: string } | null;
  sportsAchievements: { id: number; achievement: string }[];
}

const Sports = () => {

  const [sports, setSports] = useState<Sport[]>([]);
  const [selectedSport, setSelectedSport] = useState<Sport | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect( () => {
      const getSports = async () => {
         try {
             const url = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:6000"; 
             const response = await fetch(`${url}/api/getSports`);
              if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
              }
              const data = await response.json();
              const list: Sport[] = data.sports ?? [];
              setSports(list);
              if (list.length > 0) {
                setSelectedSport(list[0]);
              }
         }catch(error){
              console.error('Error fetching sports data:', error);
         }finally{
          setLoading(false);
         }  
      }
      getSports();
  }, []);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-12 text-center text-gray-500">
        Loading sports...
      </div>
    );
  }

  if (!selectedSport) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-12 text-center text-gray-500">
        No sports found.
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h2 className="text-3xl font-bold mb-8 border-b-4 border-yellow-500 inline-block">
        Sports & Athletics
      </h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-6 gap-8 bg-white rounded-2xl shadow-2xl overflow-hidden min-h-[600px]">
        
        {/* Left Sidebar: Sport List */}
        <div className="col-span-1 lg:col-span-2 bg-[#020617] p-6 space-y-2 max-h-[600px] overflow-y-auto">
          {sports.map((sport) => (
            <button
              key={sport.id}
              onClick={() => setSelectedSport(sport)}
              className={`w-full text-left px-6 py-4 rounded-xl transition-all duration-300 font-semibold uppercase tracking-wider ${
                selectedSport.id === sport.id 
                ? 'bg-yellow-500 text-[#020617] shadow-lg scale-105' 
                : 'text-white hover:bg-white/10'
              }`}
            >
              {sport.title}
            </button>
          ))}
        </div>

        {/* Right Content: Details */}
        <div key={selectedSport.id} className="col-span-1 lg:col-span-4 p-8 animate-in fade-in slide-in-from-right-4 duration-500">
          <div className="relative h-64 w-full rounded-2xl overflow-hidden mb-6 shadow-md">
            {selectedSport.image?.path && (
              <Image
                src={selectedSport.image.path}
                alt={selectedSport.title}
                fill
                className="object-cover"
                priority
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6 z-10">
              <h3 className="text-4xl font-bold text-white uppercase">{selectedSport.title}</h3>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <h4 className="text-xl font-bold text-[#020617] mb-2">Overview</h4>
              <p className="text-gray-600 leading-relaxed">{selectedSport.description}</p>
            </div>

            { selectedSport.sportsAchievements.length > 0 && (
              <div>
              <h4 className="text-xl font-bold text-[#020617] mb-2">Major Achievements</h4>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {selectedSport.sportsAchievements.map((ach) => (
                  <li key={ach.id} className="flex items-center bg-yellow-50 p-3 rounded-lg border-l-4 border-yellow-500 text-sm font-medium">
                    🏆 {ach.achievement}
                  </li>
                ))}
              </ul>
            </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Sports;