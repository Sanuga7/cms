import { BookOpen, Users, Trophy, MapPin } from 'lucide-react'; 

const Primary = () => {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16 text-gray-800">
      {/* Introduction Header */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-[#020617] mb-4">Nurturing Young Minds</h2>
        <div className="w-24 h-1 bg-yellow-500 mx-auto mb-6"></div>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Founded in 1929, the Primary Section of Lumbini College provides a solid foundation 
          for students from Grade 1 to Grade 5, fostering academic excellence and character 
          building in a supportive environment.
        </p>
      </div>

      {/* Info Grid */}
      <div className="grid md:grid-cols-2 gap-12 mb-16">
        <div className="space-y-6">
          <h3 className="text-2xl font-semibold border-l-4 border-yellow-500 pl-4">Our History</h3>
          <p className="leading-relaxed">
            Originally established as Havelock Town Junior Mixed School, the primary section 
            has grown significantly over the decades. In 2010, to accommodate rising 
            enrollment, the Primary Section moved to its current location in **Wellawatte**, 
            merging with Wallawatta Maha Vidyalaya.
          </p>
          
          <div className="bg-gray-50 p-6 rounded-xl border-l-4 border-[#020617]">
            <h4 className="font-bold mb-2 flex items-center">
              <MapPin className="mr-2 text-[#020617]" size={20} /> Campus Location
            </h4>
            <p className="text-sm text-gray-700">
              Lumbini College Primary Section,<br />
              High Street, Wellawatte,<br />
              Colombo, Sri Lanka.
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-2xl font-semibold border-l-4 border-yellow-500 pl-4">Academic Focus</h3>
          <p className="leading-relaxed">
            We follow the National Curriculum, offering education in **Sinhala Medium**. 
            Our primary goal is to ensure every child masters the core competencies of literacy 
            and numeracy while exploring their creative potential.
          </p>
          <ul className="grid grid-cols-2 gap-4">
            <li className="flex items-center text-sm font-medium"><span className="w-2 h-2 bg-[#020617] rounded-full mr-2"></span> Grade 1 - 5</li>
            <li className="flex items-center text-sm font-medium"><span className="w-2 h-2 bg-[#020617] rounded-full mr-2"></span> Extra Curricular Activities</li>
            <li className="flex items-center text-sm font-medium"><span className="w-2 h-2 bg-[#020617] rounded-full mr-2"></span> Scholarship Prep</li>
            <li className="flex items-center text-sm font-medium"><span className="w-2 h-2 bg-[#020617] rounded-full mr-2"></span> IT Literacy</li>
          </ul>
        </div>
      </div>

      {/* Activities Section */}
      <div className="bg-[#020617] text-white p-10 rounded-3xl shadow-xl">
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div className="flex flex-col items-center">
            <BookOpen size={40} className="mb-4 text-yellow-400" />
            <h4 className="text-xl font-bold mb-2">Holistic Learning</h4>
            <p className="text-blue-100 text-sm">Balanced approach between classroom theory and practical life skills.</p>
          </div>
          <div className="flex flex-col items-center">
            <Users size={40} className="mb-4 text-yellow-400" />
            <h4 className="text-xl font-bold mb-2">Cub Scouting</h4>
            <p className="text-blue-100 text-sm">One of the most active primary extra-curricular units in the region.</p>
          </div>
          <div className="flex flex-col items-center">
            <Trophy size={40} className="mb-4 text-yellow-400" />
            <h4 className="text-xl font-bold mb-2">Aesthetics</h4>
            <p className="text-blue-100 text-sm">Rich traditions in Eastern and Western music, and dancing.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Primary;