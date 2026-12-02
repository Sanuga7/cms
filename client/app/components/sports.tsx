"use client";
import React, { useState } from 'react';
import Image from 'next/image';

const sportsData = [
  {
    id: 'rugby',
    name: 'Rugby',
    description: `A powerhouse in the school circuit, Lumbini Rugby made history by clinching the 2026 Dialog Schools U19 Knockout Premier Trophy / Prime Minister’s Trophy, beating Dharmaraja College 17-10 after a stunning second-half comeback. The sport has been a staple of the college since 1974 (${new Date().getFullYear() - 1974} years).`,
    image: '/sports_cover.png',
    achievements: [
      'Premier Trophy / Prime Minister’s Trophy Champions 2026',
      'Dialog Schools Rugby Knockouts Champions 2026',
      'A-Division Promotion 2025',
    ]
  },
  {
    id: 'cricket',
    name: 'Cricket',
    description: 'The "Dark Horses" of school cricket, famous for the "Battle of the Blues and Greens" against Bandaranayake College. Recent success includes becoming Joint Champions of the U19 Division 1 Tier B Limited Overs Tournament 2023/24 with Thurstan College — their first final in over 20 years. Notable players: Prabath Jayasuriya, Vikum Sanjaya, Mohammed Aslam, Praveen Maneesha, Thanuka Dabare.',
    image: '/cricket_cover.png',
    achievements: [
      'U19 Division 1 Tier B Limited Overs Joint Champions 2023/24',
      'U19 Division 1 Tier B Runners-up 2023/24 Two-Day', // Fixed double comma here
      'Big Match Winners'
    ]
  },
  {
    id: 'athletics',
    name: 'Athletics',
    description: "A dominant force in the Colombo South zone. At the 2024 Inter-House meet, Muditha House emerged champions. Notable alumna Medhani Jayamanne and Asian Junior bronze medalist Hasindu Nethsara highlight the school's track prestige.",
    image: '/no-result.jpg',
    achievements: ['Asian Junior Bronze Medal 2023', 'Junior Tarbat Top Finishes', 'Zonal Relay Champions']
  },
  {
    id: 'volleyball',
    name: 'Volleyball',
    description: 'As the national sport of Sri Lanka, Volleyball holds a special place at Lumbini, with teams consistently reaching the final stages of the Western Province and DSI Supersport Championships.',
    image: '/no-result.jpg',
    achievements: ['Zonal Champions', 'DSI Supersport Provincial Finalists']
  },
  {
    id: 'football',
    name: 'Football',
    description: 'With a reputation for technical skill and speed, the "Lumbinians" are frequent competitors in the All-Island Inter-school Football tournaments and the Hameed Al Husseinie invitation trophies.',
    image: '/football_cover.png',
    achievements: ['All Island Invitation Finalists', 'Western Province Divisional Winners']
  },
  {
    id: 'wushu-karate',
    name: 'Combat Sports (Wushu/Karate)',
    description: 'Lumbini has a growing reputation in martial arts, with students regularly securing medals in Kata and Sanda categories at the National Schools Games.',
    image: '/no-result.jpg',
    achievements: ['National Schools Games Gold Medalists', 'Junior National Wushu Champions']
  },
  {
    id: 'chess',
    name: 'Chess',
    description: "The intellectual discipline of Chess is highly active at Lumbini, with the college team participating in the Sri Lanka Schools' Chess Association (SLSCA) team championships.",
    image: '/no-result.jpg',
    achievements: ['All Island Individual Placements', 'Western Province Team Bronze']
  },
  {
    id: 'badminton',
    name: 'Badminton',
    description: 'Lumbini shuttlers compete in the All-Island Schools Badminton Championships and Western Province tournaments, with strong showings in U15 and U17 boys/girls categories.',
    image: '/badminton_cover.png',
    achievements: ['Western Province Age Group Quarter Finalists', 'Colombo South Zonal Competitors']
  },
  {
    id: 'basketball',
    name: 'Basketball',
    description: 'The basketball team is a regular in Colombo South Zone tournaments. Known for aggressive defense and fast breaks. The school court was fully renovated in 2022.',
    image: '/no-result.jpg',
    achievements: ['Colombo South Zone Competitors', 'U19 Divisional League Participants']
  },
  {
    id: 'table-tennis',
    name: 'Table Tennis',
    description: 'Lumbini TT players feature in All-Island Schools Table Tennis Championships. The U19 boys team reached the Western Province quarter-finals in 2023.',
    image: '/no-result.jpg',
    achievements: ['Western Province U19 Quarter Finalists 2023', 'Zonal Schools TT Participants']
  }
];

const Sports = () => {
  const [selectedSport, setSelectedSport] = useState(sportsData[0]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h2 className="text-3xl font-bold mb-8 border-b-4 border-yellow-500 inline-block">
        Sports & Athletics
      </h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-6 gap-8 bg-white rounded-2xl shadow-2xl overflow-hidden min-h-[600px]">
        
        {/* Left Sidebar: Sport List */}
        <div className="col-span-1 lg:col-span-2 bg-[#020617] p-6 space-y-2 max-h-[600px] overflow-y-auto">
          {sportsData.map((sport) => (
            <button
              key={sport.id}
              onClick={() => setSelectedSport(sport)}
              className={`w-full text-left px-6 py-4 rounded-xl transition-all duration-300 font-semibold uppercase tracking-wider ${
                selectedSport.id === sport.id 
                ? 'bg-yellow-500 text-[#020617] shadow-lg scale-105' 
                : 'text-white hover:bg-white/10'
              }`}
            >
              {sport.name}
            </button>
          ))}
        </div>

        {/* Right Content: Details */}
        <div key={selectedSport.id} className="col-span-1 lg:col-span-4 p-8 animate-in fade-in slide-in-from-right-4 duration-500">
          <div className="relative h-64 w-full rounded-2xl overflow-hidden mb-6 shadow-md">
            <Image 
              src={selectedSport.image} 
              alt={selectedSport.name} 
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6 z-10">
              <h3 className="text-4xl font-bold text-white uppercase">{selectedSport.name}</h3>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <h4 className="text-xl font-bold text-[#020617] mb-2">Overview</h4>
              <p className="text-gray-600 leading-relaxed">{selectedSport.description}</p>
            </div>

            <div>
              <h4 className="text-xl font-bold text-[#020617] mb-2">Major Achievements</h4>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {selectedSport.achievements.map((ach, index) => (
                  <li key={index} className="flex items-center bg-yellow-50 p-3 rounded-lg border-l-4 border-yellow-500 text-sm font-medium">
                    🏆 {ach}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Sports;