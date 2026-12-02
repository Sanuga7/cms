"use client";
import React, { useState } from "react";
import Image from "next/image";
import { Users, Search, Sparkles, ArrowRight } from "lucide-react";

interface Society {
  id: string;
  name: string;
  category:
    | "Academic & Innovation"
    | "Arts & Media"
    | "Leadership & Service"
    | "Health & Environment";
  description: string;
  image: string;
  keyFocus: string[];
}

const societiesData: Society[] = [
  {
    id: "it-club",
    name: "IT Club",
    category: "Academic & Innovation",
    description:
      "Drives technological literacy, software skills, and digital innovation across the school, spearheading the college's Annual IT Day.",
    image: "/no-result.jpg",
    keyFocus: ["Annual IT Day", "Computing & Coding", "Tech Competitions"],
  },
  {
    id: "new-inventors-club",
    name: "New Inventors Club",
    category: "Academic & Innovation",
    description:
      "Encourages hands-on creativity, engineering thinking, and practical problem-solving, contributing to the school's Annual Technical Day and national invention exhibitions.",
    image: "/no-result.jpg",
    keyFocus: ["Annual Technical Day", "Prototyping", "Student Innovations"],
  },
  {
    id: "maths-society",
    name: "Maths Society",
    category: "Academic & Innovation",
    description:
      "Promotes analytical thinking and mathematical excellence through quizzes, olympiad preparation, and peer-led problem-solving sessions.",
    image: "/no-result.jpg",
    keyFocus: ["Olympiad Prep", "Math Quizzes", "Analytical Skills"],
  },
  {
    id: "commerce-society",
    name: "Commerce Society",
    category: "Academic & Innovation",
    description:
      "Connects A/L and O/L commerce students with practical business, accounting, and entrepreneurship skills through seminars and inter-school events.",
    image: "/no-result.jpg",
    keyFocus: ["Commerce Day", "Entrepreneurship", "Business Seminars"],
  },
  {
    id: "english-language-society",
    name: "English Language Society",
    category: "Academic & Innovation",
    description:
      "Builds confidence in spoken and written English through literature, drama, and public speaking, organizing the college's Annual English Day.",
    image: "/no-result.jpg",
    keyFocus: ["Annual English Day", "Creative Writing", "Public Speaking"],
  },
  {
    id: "china-radio-club",
    name: "China Radio Club",
    category: "Arts & Media",
    description:
      "A unique cultural and broadcasting society at Lumbini College that explores international radio, cultural exchange, and communication.",
    image: "/no-result.jpg",
    keyFocus: ["Cultural Exchange", "Radio & Listening", "Global Awareness"],
  },
  {
    id: "drama-society",
    name: "Drama Society",
    category: "Arts & Media",
    description:
      "Nurtures acting, directing, and stagecraft, carrying forward Lumbini College's rich theatrical heritage.",
    image: "/no-result.jpg",
    keyFocus: ["Stage Productions", "Inter-School Drama", "Acting Workshops"],
  },
  {
    id: "eastern-western-bands",
    name: "Eastern & Western Bands",
    category: "Arts & Media",
    description:
      "Provides the ceremonial rhythm and musical pride of Lumbini College at the Annual Sports Meet, Colours Night, and national school parades.",
    image: "/no-result.jpg",
    keyFocus: ["Annual Sports Meet", "Ceremonial Parades", "Musical Training"],
  },
  {
    id: "media-unit",
    name: "Media Unit",
    category: "Arts & Media",
    description:
      "Handles school announcing, event broadcasting, journalism, and live coverage for major college assemblies, sports meets, and annual functions.",
    image: "/no-result.jpg",
    keyFocus: ["Event Broadcasting", "School Announcing", "Journalism"],
  },
  {
    id: "photographic-society",
    name: "Photographic Society",
    category: "Arts & Media",
    description:
      "Captures the defining moments of school life—from sports victories to cultural festivals—while training students in visual storytelling.",
    image: "/no-result.jpg",
    keyFocus: ["Event Photography", "Visual Storytelling", "Exhibitions"],
  },
  {
    id: "oratory-debating-union",
    name: "Oratory & Debating Union",
    category: "Leadership & Service",
    description:
      "Sharpens critical thinking, argumentation, and eloquence, representing Lumbini College in inter-school debating and oratory competitions.",
    image: "/no-result.jpg",
    keyFocus: ["Inter-School Debates", "Oratory", "Critical Thinking"],
  },
  {
    id: "buddhist-society",
    name: "Buddhist Society",
    category: "Leadership & Service",
    description:
      "Guides spiritual and moral development through religious observances, Sil programs, Vesak activities, and Dhamma education.",
    image: "/no-result.jpg",
    keyFocus: ["Religious Observances", "Dhamma Programs", "Community Welfare"],
  },
  {
    id: "prefects-guild",
    name: "Prefects' Guild",
    category: "Leadership & Service",
    description:
      "Bridges the gap between teachers and students, upholding college discipline and leadership across Steward, Junior, Senior, Deputy, and Head Prefect ranks.",
    image: "/no-result.jpg",
    keyFocus: ["Student Leadership", "School Discipline", "Event Coordination"],
  },
  {
    id: "red-cross-society",
    name: "Red Cross Society",
    category: "Health & Environment",
    description:
      "Trains students in first aid, emergency response, and humanitarian service, supporting safety during sports meets and school events.",
    image: "/no-result.jpg",
    keyFocus: ["First Aid Support", "Humanitarian Service", "Disaster Preparedness"],
  },
  {
    id: "environment-society",
    name: "Environment Society",
    category: "Health & Environment",
    description:
      "Champions sustainability, green campus initiatives, and ecological awareness among students.",
    image: "/no-result.jpg",
    keyFocus: ["Green Initiatives", "Conservation", "Eco Awareness"],
  },
];

const categories = [
  "All",
  "Academic & Innovation",
  "Arts & Media",
  "Leadership & Service",
] as const;

const Societies = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeSociety, setActiveSociety] = useState<Society>(societiesData[0]);

  const filteredSocieties = societiesData.filter((society) => {
    const matchesCategory =
      selectedCategory === "All" || society.category === selectedCategory;
    const matchesSearch =
      society.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      society.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="max-w-7xl mx-auto px-6 py-12 font-sans">
      {/* Header & Search */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#800000] block mb-2">
            Co-Curricular Life
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#020617] border-b-4 border-[#F6BE00] inline-block pb-1">
            Clubs & Societies
          </h2>
        </div>

        <div className="relative w-full md:w-72">
          <Search
            size={18}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            placeholder="Search societies..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm text-[#020617] focus:outline-none focus:border-[#F6BE00] focus:ring-2 focus:ring-[#F6BE00]/20 transition"
          />
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2.5 mb-10">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
              selectedCategory === category
                ? "bg-[#020617] text-[#F6BE00] shadow-md scale-105"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Featured Spotlight Card */}
      <div className="bg-[#020617] text-white rounded-3xl overflow-hidden shadow-2xl mb-12 border border-gray-800">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Image */}
          <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-[340px]">
            <Image
              src={activeSociety.image}
              alt={activeSociety.name}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#020617] via-[#020617]/40 to-transparent" />
            <span className="absolute top-5 left-5 bg-[#F6BE00] text-[#020617] text-[11px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider shadow">
              {activeSociety.category}
            </span>
          </div>

          {/* Details */}
          <div className="lg:col-span-7 p-8 md:p-10 flex flex-col justify-between">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                {activeSociety.name}
              </h3>
              <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-8">
                {activeSociety.description}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3 flex items-center gap-2">
                <Sparkles size={15} className="text-[#F6BE00]" /> Key Focus Areas
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {activeSociety.keyFocus.map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-white/5 border-l-2 border-[#F6BE00] px-3.5 py-2.5 rounded-r-lg text-xs text-gray-200 font-medium"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Societies Grid */}
      {filteredSocieties.length === 0 ? (
        <div className="text-center py-16 bg-gray-50 rounded-2xl border border-dashed border-gray-300">
          <p className="text-gray-500 font-medium">
            No societies matched &quot;{searchQuery}&quot;. Try clearing your search or switching categories.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredSocieties.map((society) => {
            const isSelected = activeSociety.id === society.id;
            return (
              <div
                key={society.id}
                onClick={() => setActiveSociety(society)}
                className={`cursor-pointer rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between border-2 ${
                  isSelected
                    ? "bg-[#020617] text-white border-[#F6BE00] shadow-xl -translate-y-1"
                    : "bg-white text-[#020617] border-gray-100 shadow-md hover:shadow-xl hover:border-[#F6BE00]/60"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded ${
                        isSelected
                          ? "bg-[#F6BE00] text-[#020617]"
                          : "bg-yellow-50 text-[#020617] border border-yellow-200"
                      }`}
                    >
                      {society.category}
                    </span>
                    <Users
                      size={18}
                      className={isSelected ? "text-[#F6BE00]" : "text-gray-400"}
                    />
                  </div>

                  <h3 className="text-lg font-bold leading-snug mb-2">
                    {society.name}
                  </h3>
                  <p
                    className={`text-xs leading-relaxed line-clamp-3 mb-4 ${
                      isSelected ? "text-gray-300" : "text-gray-600"
                    }`}
                  >
                    {society.description}
                  </p>
                </div>

                <div
                  className={`pt-4 border-t flex items-center justify-between text-xs font-semibold ${
                    isSelected
                      ? "border-gray-800 text-[#F6BE00]"
                      : "border-gray-100 text-[#020617]"
                  }`}
                >
                  <span>{isSelected ? "Viewing Details" : "View Society"}</span>
                  <ArrowRight size={14} />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default Societies;