import React from 'react'

const Principal = () => {
  return (
    <div className="flex flex-col items-center text-center space-y-6 py-8">
  
      <div className="relative group">
        <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-[#F6BE00] shadow-xl">
          <img 
            src="/no-result.jpg" 
            alt="Principal of Lumbini College" 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
          />
        </div>

        <div className="absolute -bottom-2 bg-[#020617] text-white text-[10px] px-3 py-1 rounded-full uppercase tracking-widest border border-[#F6BE00]">
          Administration
        </div>
      </div>

      <div className="max-w-2xl px-4">
        <h3 className="text-3xl font-bold text-[#020617] mb-1">
          Dr. Jane Smith
        </h3>
        <p className="text-[#800000] font-semibold text-sm uppercase tracking-wider mb-4">
          Principal (2020 - Present)
        </p>
        
        <div className="relative">
          <span className="absolute -top-4 -left-4 text-6xl text-gray-200 font-serif -z-10">"</span>
          
          <p className="text-gray-600 leading-relaxed italic text-lg">
            "At Lumbini College, we believe in nurturing every student's potential. 
            Our mission is to provide an environment where 'Nothing is Impossible', 
            fostering both academic excellence and strength of character."
          </p>
          
          <span className="absolute -bottom-8 -right-4 text-6xl text-gray-200 font-serif -z-10">"</span>
        </div>
      </div>
    </div>
  )
}

export default Principal