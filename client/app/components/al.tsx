import React from 'react';
import { BriefcaseBusiness, School, GraduationCap } from 'lucide-react';

const AdvancedLevel = () => {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16 text-gray-800">
      
      {/* Introduction Header */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-[#020617] mb-4 uppercase tracking-wider">Advanced Level Section</h2>
        <div className="w-24 h-1 bg-yellow-500 mx-auto mb-6"></div>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          The G.C.E. Advanced Level is the final phase of academic specialization, designed to 
          bridge the gap between secondary education and tertiary study or professional 
          careers, focusing on Grade 12 to Grade 13.
        </p>
      </div>

      {/* Info Grid */}
      <div className="grid md:grid-cols-2 gap-12 mb-16">
        <div className="space-y-6">
          <h3 className="text-2xl font-semibold border-l-4 border-yellow-500 pl-4">A/L Streams Offered</h3>
          <p className="leading-relaxed">
            Lumbini College offers a diverse range of subject streams, tailored to the unique 
            talents and career aspirations of our senior students.
          </p>
          
          <div className="bg-gray-50 p-6 rounded-xl border-l-4 border-[#020617]">
            <h4 className="font-bold mb-2 flex items-center">
              <School className="mr-2 text-[#020617]" size={20} /> Our Dynamic Streams
            </h4>
            <ul className="text-sm text-gray-700 grid grid-cols-2 gap-x-4">
              <li>• Physical Science</li>
              <li>• Commerce</li>
              <li>• Arts</li>
              <li>• Technology</li>
            </ul>
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-2xl font-semibold border-l-4 border-yellow-500 pl-4">Preparation & Guidance</h3>
          <p className="leading-relaxed">
            Success at A/L requires strategic preparation. We provide our students with 
            unmatched academic support and comprehensive guidance.
          </p>
          <ul className="grid grid-cols-2 gap-4">
            <li className="flex items-center text-sm font-medium"><span className="w-2 h-2 bg-[#020617] rounded-full mr-2"></span> Career Counseling</li>
            <li className="flex items-center text-sm font-medium"><span className="w-2 h-2 bg-[#020617] rounded-full mr-2"></span> Higher Education Planning</li>
            <li className="flex items-center text-sm font-medium"><span className="w-2 h-2 bg-[#020617] rounded-full mr-2"></span> Revision Seminars</li>
            <li className="flex items-center text-sm font-medium"><span className="w-2 h-2 bg-[#020617] rounded-full mr-2"></span> Laboratory Facilities</li>
          </ul>
        </div>
      </div>

      {/* Activities Section - using a Deep Blue/Black accent */}
      <div className="bg-[#020617] text-white p-10 rounded-3xl shadow-xl">
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div className="flex flex-col items-center">
            <BriefcaseBusiness size={40} className="mb-4 text-yellow-400" />
            <h4 className="text-xl font-bold mb-2">Tertiary Path</h4>
            <p className="text-blue-100 text-sm">Providing the highest entry rate to state universities in the region.</p>
          </div>
          <div className="flex flex-col items-center">
            <GraduationCap size={40} className="mb-4 text-yellow-400" />
            <h4 className="text-xl font-bold mb-2">Academic Excellence</h4>
            <p className="text-blue-100 text-sm">Consistent achievement of top island ranks across multiple streams.</p>
          </div>
          <div className="flex flex-col items-center">
            <School size={40} className="mb-4 text-yellow-400" />
            <h4 className="text-xl font-bold mb-2">Holistic Development</h4>
            <p className="text-blue-100 text-sm">Fostering leadership and critical thinking for future challenges.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdvancedLevel;