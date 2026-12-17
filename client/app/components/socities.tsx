"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Users, Search, Sparkles, ArrowRight } from "lucide-react";

interface Category {
  id: number;
  name: string;
}

interface Society {
  id: number;
  title: string;
  category: { name: string };
  description: string;
  categoryId: number;
  mic: string;
  statusId: number;
  status: { status: string };
  imageId: number;
  image: { path: string } | null;
  societyFocusAreas: { id: number; focusArea: string }[];
}

const Societies = () => {
  const [societies, setSocieties] = useState<Society[]>([]);
  const [categories, setCategories] = useState<Category[]>([
    { id: 0, name: "All" },
  ]);
  const [selectedSociety, setSelectedSociety] = useState<Society | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getSocieties = async () => {
      try {
        const url = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:6000";
        const response = await fetch(`${url}/api/getSocieties`);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        const list: Society[] = data.societies ?? [];
        const fetchCategories: { id: number; name: string }[] =
          data.categories ?? [];
        setSocieties(list);
        setCategories([{ id: 0, name: "All" }, ...fetchCategories]);
      } catch (error) {
        console.error("Error fetching societies data:", error);
      } finally {
        setLoading(false);
      }
    };
    getSocieties();
  }, []);

  const filteredSocieties = societies.filter((society) => {
    const matchesCategory =
      selectedCategory === 0 || society.categoryId === selectedCategory;
    const query = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !query ||
      society.title.toLowerCase().includes(query) ||
      society.description.toLowerCase().includes(query) ||
      society.mic.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-12 text-center text-gray-500">
        Loading societies...
      </div>
    );
  }

  if (!selectedSociety) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-12 text-center text-gray-500">
        No societies found.
      </div>
    );
  }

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
            onChange={(e) => setSearchQuery(e.target.value)
            }
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm text-[#020617] focus:outline-none focus:border-[#F6BE00] focus:ring-2 focus:ring-[#F6BE00]/20 transition"
          />
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2.5 mb-10">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
              selectedCategory === category.id
                ? "bg-[#020617] text-[#F6BE00] shadow-md scale-105"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {category.name}
          </button>
        ))}
      </div>

      {/* Featured Spotlight Card */}
      <div className="bg-[#020617] text-white rounded-3xl overflow-hidden shadow-2xl mb-12 border border-gray-800">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Image */}
          <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-[340px]">
            {selectedSociety.image?.path && (
              <Image
                src={selectedSociety.image.path}
                alt={selectedSociety.title}
                fill
                className="object-cover"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#020617] via-[#020617]/40 to-transparent" />
            <span className="absolute top-5 left-5 bg-[#F6BE00] text-[#020617] text-[11px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider shadow">
              {selectedSociety.category.name}
            </span>
          </div>

          {/* Details */}
          <div className="lg:col-span-7 p-8 md:p-10 flex flex-col justify-between">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                {selectedSociety.title}
              </h3>
              <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-8">
                {selectedSociety.description}
              </p>
            </div>

            {selectedSociety.societyFocusAreas.length > 0 && (
              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3 flex items-center gap-2">
                  <Sparkles size={15} className="text-[#F6BE00]" /> Key Focus
                  Areas
                </h4>
               <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {selectedSociety.societyFocusAreas.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white/5 border-l-2 border-[#F6BE00] px-3.5 py-2.5 rounded-r-lg text-xs text-gray-200 font-medium"
                  >
                    {item.focusArea}
                  </div>
                ))}
              </div>   
            </div>
            )}
          </div>
        </div>
      </div>

      {/* Societies Grid */}
      {filteredSocieties.length === 0 ? (
        <div className="text-center py-16 bg-gray-50 rounded-2xl border border-dashed border-gray-300">
          <p className="text-gray-500 font-medium">
            No societies matched &quot;{searchQuery}&quot;. Try clearing your
            search or switching categories.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredSocieties.map((society) => {
            const isSelected = selectedSociety.id === society.id;
            return (
              <div
                key={society.id}
                onClick={() => setSelectedSociety(society)}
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
                      {society.category.name}
                    </span>
                    <Users
                      size={18}
                      className={
                        isSelected ? "text-[#F6BE00]" : "text-gray-400"
                      }
                    />
                  </div>

                  <h3 className="text-lg font-bold leading-snug mb-2">
                    {society.title}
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
