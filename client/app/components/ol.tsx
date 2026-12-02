import React from 'react';
import { Target, PencilRuler, BrainCircuit } from 'lucide-react';

const OrdinaryLevel = () => {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16 text-gray-800">
      
      {/* Introduction Header */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-[#020617] mb-4 uppercase tracking-wider">Ordinary Level Section</h2>
        <div className="w-24 h-1 bg-yellow-500 mx-auto mb-6"></div>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          The G.C.E. Ordinary Level is a crucial milestone for every Lumbini student. 
          Our O/L section provides a robust academic framework, preparing students from Grade 10 to Grade 11 
          for success in their national examinations.
        </p>
      </div>

      {/* Info Grid */}
      <div className="grid md:grid-cols-2 gap-12 mb-16">
        <div className="space-y-6">
          <h3 className="text-2xl font-semibold border-l-4 border-yellow-500 pl-4">Examination Focus</h3>
          <p className="leading-relaxed">
            Students specialize in nine subjects, culminating in the national G.C.E. O/L 
            examinations. Success at this stage is essential for progression into Advanced 
            Level studies, and our faculty is dedicated to providing intensive preparation.
          </p>
          
          <div className="bg-gray-50 p-6 rounded-xl border-l-4 border-[#020617]">
            <h4 className="font-bold mb-2 flex items-center">
              <Target className="mr-2 text-[#020617]" size={20} /> Core Subjects
            </h4>
            <ul className="text-sm text-gray-700 grid grid-cols-2 gap-x-4">
              <li>• Mathematics</li>
              <li>• Science</li>
              <li>• English</li>
              <li>• Sinhala Language</li>
              <li>• Religion</li>
              <li>• History</li>
            </ul>
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-2xl font-semibold border-l-4 border-yellow-500 pl-4">Curriculum Stream</h3>
          <p className="leading-relaxed">
            In addition to the six compulsory subjects, students select three dynamic 
            subject areas from the standard national buckets, allowing them to begin 
            exploring their specific interests and strengths.
          </p>
        </div>
      </div>

      {/* Activities Section - using a Red accent to contrast the Blue Primary section */}
      <div className="bg-[#020617] text-white p-10 rounded-3xl shadow-xl">
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div className="flex flex-col items-center">
            <PencilRuler size={40} className="mb-4 text-yellow-400" />
            <h4 className="text-xl font-bold mb-2">Academic Support</h4>
            <p className="text-red-100 text-sm">Special seminars and past-paper revision classes for all students.</p>
          </div>
          <div className="flex flex-col items-center">
            <BrainCircuit size={40} className="mb-4 text-yellow-400" />
            <h4 className="text-xl font-bold mb-2">Subject Selection</h4>
            <p className="text-red-100 text-sm">Guidance for choosing optimal optional subjects for future A/L streams.</p>
          </div>
          <div className="flex flex-col items-center">
            <Target size={40} className="mb-4 text-yellow-400" />
            <h4 className="text-xl font-bold mb-2">O/L Success</h4>
            <p className="text-red-100 text-sm">Consistent high achievement rate and multiple island-rank distinctions.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrdinaryLevel;