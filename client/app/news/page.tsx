"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Calendar, Clock, MapPin, Search, ArrowRight } from "lucide-react";

interface NewsItem {
  id: number;
  category: string;
  addedTime: string;
  title: string;
  description: string;
  image?: { path: string } | null;
}

interface EventItem {
  id: number;
  eventDate: string;
  title: string;
  location: string;
  category: string;
  description: string;
}

// Temporary mock data shaped like your Prisma response
const updates: NewsItem[] = [
  {
    id: 1,
    category: "School News",
    addedTime: "2026-06-18T08:00:00.000Z",
    title: "Welcome to a New Academic Year at Lumbini College",
    description:
      "A fresh year of learning, friendship, and opportunity begins at Lumbini College. Teachers, prefects, and administration welcomed students across all grades with a morning assembly emphasizing academic focus, discipline, and co-curricular participation.",
    image: { path: "/images/news/academic-year.jpg" },
  },
  {
    id: 2,
    category: "Student Achievements",
    addedTime: "2026-06-10T08:00:00.000Z",
    title: "Students Shine at the Annual Science Exhibition",
    description:
      "Our students showcased remarkable ingenuity at this year's Science Exhibition, presenting projects spanning renewable energy, robotics, and environmental conservation.",
    image: { path: "/images/news/science-exhibition.jpg" },
  },
  {
    id: 3,
    category: "Sports Achievements",
    addedTime: "2026-05-28T08:00:00.000Z",
    title: "Our Teams Bring Home Championship Titles",
    description:
      "Months of early morning training and relentless determination paid off as Lumbini College athletes secured podium finishes and championship trophies across inter-school tournaments.",
    image: { path: "/images/news/sports-championship.jpg" },
  },
  {
    id: 4,
    category: "Events",
    addedTime: "2026-05-15T08:00:00.000Z",
    title: "Annual English Day Celebrates Literature & Oratory",
    description:
      "Organized by the English Language Society, the Annual English Day brought together students from junior and senior sections for an afternoon of stage performances and competitions.",
    image: null,
  },
];

const events: EventItem[] = [
  {
    id: 1,
    eventDate: "2026-06-24T09:00:00.000Z",
    title: "Parents & Teachers Meeting",
    location: "Main Hall & Classrooms",
    category: "Academic",
    description: "Term 1 progress review with class teachers.",
  },
  {
    id: 2,
    eventDate: "2026-07-05T08:00:00.000Z",
    title: "Annual Inter-House Sports Meet",
    location: "College Grounds",
    category: "Sports",
    description: "Annual track and field championships.",
  },
  {
    id: 3,
    eventDate: "2026-07-18T14:00:00.000Z",
    title: "Student Talent Showcase",
    location: "Lumbini Theater",
    category: "Cultural",
    description: "Music, drama, and dance performances.",
  },
];

const categories = [
  "All",
  "School News",
  "Student Achievements",
  "Sports Achievements",
  "Events",
] as const;

export default function NewsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredUpdates = updates.filter((item) => {
    const matchesCategory =
      selectedCategory === "All" || item.category === selectedCategory;
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="min-h-screen bg-gray-50 text-[#020617] font-sans">
      {/* Page Banner */}
      <header className="bg-[#020617] text-white border-b-4 border-[#F6BE00]">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <p className="text-xs font-bold uppercase tracking-widest text-[#F6BE00] mb-3">
            Lumbini College • Colombo 05
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            News &amp; Events
          </h1>
          <p className="mt-4 max-w-2xl text-gray-300 text-base leading-relaxed">
            Latest announcements, student achievements, sporting victories, and
            upcoming events from our college community.
          </p>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-14 space-y-20">
        {/* Latest Updates */}
        <section>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#800000] mb-1">
                From Our Community
              </p>
              <h2 className="text-3xl font-bold text-[#020617]">
                Latest Updates
              </h2>
            </div>

            <div className="relative w-full md:w-72">
              <Search
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                placeholder="Search news..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-300 bg-white text-sm focus:outline-none focus:border-[#020617]"
              />
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition cursor-pointer ${
                  selectedCategory === category
                    ? "bg-[#020617] text-[#F6BE00]"
                    : "bg-white text-gray-700 border border-gray-200 hover:border-[#020617]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* News Cards Grid with Cover Images */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredUpdates.map((item) => (
              <Link
                key={item.id}
                href={`/news/${item.id}`}
                className="bg-white rounded-xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-md hover:border-[#F6BE00] transition flex flex-col justify-between group"
              >
                <div>
                  {/* Cover Image */}
                  <div className="relative h-48 w-full bg-[#020617] overflow-hidden">
                    {item.image?.path ? (
                      <img
                        src={item.image.path}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#020617] to-[#1e293b] text-[#F6BE00]/70 text-xs font-bold uppercase tracking-widest">
                        Lumbini College
                      </div>
                    )}
                    <span className="absolute top-3 left-3 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-[#020617]/90 text-[#F6BE00]">
                      {item.category}
                    </span>
                  </div>

                  {/* Card Text */}
                  <div className="p-6">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 mb-2">
                      <Calendar size={13} className="text-[#800000]" />
                      {new Date(item.addedTime).toLocaleDateString("en-US", {
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </div>

                    <h3 className="text-lg font-bold text-[#020617] mb-2 group-hover:text-[#800000] transition line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#020617] group-hover:text-[#800000] transition">
                    Read Full Story{" "}
                    <ArrowRight
                      size={15}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Upcoming Events */}
        <section className="pt-10 border-t border-gray-200">
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-widest text-[#800000] mb-1">
              Save the Date
            </p>
            <h2 className="text-3xl font-bold text-[#020617]">
              Upcoming Events
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {events.map((event) => {
              const dateObj = new Date(event.eventDate);
              const day = dateObj.toLocaleDateString("en-US", { day: "2-digit" });
              const month = dateObj
                .toLocaleDateString("en-US", { month: "short" })
                .toUpperCase();
              const time = dateObj.toLocaleTimeString("en-US", {
                hour: "numeric",
                minute: "2-digit",
              });

              return (
                <div
                  key={event.id}
                  className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:border-[#F6BE00] transition flex items-start gap-4"
                >
                  <div className="w-16 shrink-0 rounded-lg bg-[#020617] text-white text-center py-3 border-b-4 border-[#F6BE00]">
                    <div className="text-xl font-extrabold leading-none">
                      {day}
                    </div>
                    <div className="text-[10px] font-bold tracking-widest text-[#F6BE00] mt-1">
                      {month}
                    </div>
                  </div>

                  <div className="min-w-0">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#800000]">
                      {event.category}
                    </span>
                    <h3 className="text-base font-bold text-[#020617] mt-0.5 mb-2">
                      {event.title}
                    </h3>
                    <div className="space-y-1 text-xs text-gray-600">
                      <p className="flex items-center gap-1.5">
                        <Clock size={13} className="text-[#800000] shrink-0" />
                        {time}
                      </p>
                      <p className="flex items-center gap-1.5">
                        <MapPin size={13} className="text-[#800000] shrink-0" />
                        {event.location}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}