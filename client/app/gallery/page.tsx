"use client";
import React, { useState } from "react";
import Image from "next/image";
import { ExternalLink, Search, Calendar, Images, Camera } from "lucide-react";

interface GalleryAlbum {
  id: string;
  title: string;
  category: "Sports" | "Events" | "Academics" | "Cultural";
  date: string;
  coverImage: string;
  externalUrl: string;
  platform: "Facebook Album" | "Google Photos" | "Google Drive";
}

const albums: GalleryAlbum[] = [
  {
    id: "sports-meet-2025",
    title: "Annual Inter-House Sports Meet 2025",
    category: "Sports",
    date: "March 2025",
    coverImage: "/no-result.jpg",
    externalUrl: "https://www.facebook.com",
    platform: "Facebook Album",
  },
  {
    id: "big-match",
    title: "Battle of the Blues & Greens – Big Match",
    category: "Sports",
    date: "March 2025",
    coverImage: "/no-result.jpg",
    externalUrl: "https://www.facebook.com",
    platform: "Facebook Album",
  },
  {
    id: "prefects-investiture",
    title: "Prefects' Guild Investiture Ceremony",
    category: "Events",
    date: "February 2025",
    coverImage: "/no-result.jpg",
    externalUrl: "https://photos.google.com",
    platform: "Google Photos",
  },
  {
    id: "english-day",
    title: "Annual English Day Celebrations",
    category: "Academics",
    date: "October 2024",
    coverImage: "/no-result.jpg",
    externalUrl: "https://www.facebook.com",
    platform: "Facebook Album",
  },
  {
    id: "colours-night",
    title: "Annual Colours Awarding Ceremony",
    category: "Sports",
    date: "November 2024",
    coverImage: "/no-result.jpg",
    externalUrl: "https://photos.google.com",
    platform: "Google Photos",
  },
  {
    id: "vesak-bhakthi-gee",
    title: "Vesak Lantern Exhibition & Bhakthi Gee",
    category: "Cultural",
    date: "May 2024",
    coverImage: "/no-result.jpg",
    externalUrl: "https://drive.google.com",
    platform: "Google Drive",
  },
];

const categories = ["All", "Sports", "Events", "Academics", "Cultural"] as const;

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredAlbums = albums.filter((album) => {
    const matchesCategory =
      selectedCategory === "All" || album.category === selectedCategory;
    const matchesSearch = album.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="min-h-screen bg-gray-50 text-[#020617] font-sans">
      {/* Header Banner */}
      <header className="bg-[#020617] text-white border-b-4 border-[#F6BE00]">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#F6BE00] mb-3">
            <Camera size={16} />
            <span>Lumbini College • Media Archive</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Photo Gallery
          </h1>
          <p className="mt-4 max-w-2xl text-gray-300 text-base leading-relaxed">
            Explore moments from our sports meets, cultural festivals, and
            college milestones. Select any album below to view the full photo
            collection.
          </p>
        </div>
      </header>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-6 py-14">
        {/* Filter & Search Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition ${
                  selectedCategory === category
                    ? "bg-[#020617] text-[#F6BE00]"
                    : "bg-white text-gray-700 border border-gray-200 hover:border-[#020617]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Search albums..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-300 bg-white text-sm focus:outline-none focus:border-[#020617]"
            />
          </div>
        </div>

        {/* Album Grid */}
        {filteredAlbums.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-gray-300">
            <Images className="mx-auto text-gray-300 mb-3" size={36} />
            <p className="text-gray-500 font-medium">
              No albums matched &quot;{searchQuery}&quot;.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredAlbums.map((album) => (
              <a
                key={album.id}
                href={album.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                {/* Cover Image */}
                <div className="relative h-56 w-full bg-gray-200 overflow-hidden">
                  <Image
                    src={album.coverImage}
                    alt={album.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Subtle dark gradient at bottom for polish */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#020617]/70 via-transparent to-transparent" />

                  {/* Category Badge */}
                  <span className="absolute top-3 left-3 bg-[#F6BE00] text-[#020617] text-[10px] font-extrabold px-2.5 py-1 rounded uppercase tracking-wider shadow">
                    {album.category}
                  </span>

                  {/* External Platform Pill */}
                  <span className="absolute bottom-3 right-3 bg-[#020617]/85 text-white text-[11px] font-semibold px-3 py-1 rounded-full flex items-center gap-1.5 backdrop-blur-sm">
                    {album.platform}
                    <ExternalLink size={12} className="text-[#F6BE00]" />
                  </span>
                </div>

                {/* Card Body */}
                <div className="p-6 flex flex-col justify-between flex-1">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#800000] uppercase tracking-wider mb-2">
                      <Calendar size={13} />
                      {album.date}
                    </div>
                    <h2 className="text-lg font-bold text-[#020617] leading-snug group-hover:text-[#800000] transition">
                      {album.title}
                    </h2>
                  </div>

                  <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-[#020617]">
                    <span>Open Full Album</span>
                    <ExternalLink
                      size={14}
                      className="text-gray-400 group-hover:text-[#020617] group-hover:translate-x-0.5 transition"
                    />
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}