"use client";
import React, { useState } from "react";
import { Calendar, Clock, MapPin, Search, ArrowRight, X } from "lucide-react";

interface NewsItem {
  id: string;
  category: "School News" | "Student Achievements" | "Sports Achievements" | "Events";
  date: string;
  title: string;
  summary: string;
  content: string;
}

interface EventItem {
  id: string;
  day: string;
  month: string;
  title: string;
  time: string;
  location: string;
  category: string;
}

const updates: NewsItem[] = [
  {
    id: "new-academic-year",
    category: "School News",
    date: "June 18, 2024",
    title: "Welcome to a New Academic Year at Lumbini College",
    summary:
      "A fresh year of learning, friendship, and opportunity begins as we welcome students back to campus.",
    content:
      "A fresh year of learning, friendship, and opportunity begins at Lumbini College. Teachers, prefects, and administration welcomed students across all grades with a morning assembly emphasizing academic focus, discipline, and co-curricular participation.",
  },
  {
    id: "science-exhibition",
    category: "Student Achievements",
    date: "June 10, 2024",
    title: "Students Shine at the Annual Science Exhibition",
    summary:
      "Congratulations to our young innovators for representing the college with creativity and confidence.",
    content:
      "Our students showcased remarkable ingenuity at this year's Science Exhibition, presenting projects spanning renewable energy, robotics, and environmental conservation.",
  },
  {
    id: "sports-championship",
    category: "Sports Achievements",
    date: "May 28, 2024",
    title: "Our Teams Bring Home Championship Titles",
    summary:
      "Dedication and teamwork led our athletes to an outstanding inter-school season across multiple disciplines.",
    content:
      "Months of early morning training and relentless determination paid off as Lumbini College athletes secured podium finishes and championship trophies across inter-school tournaments.",
  },
  {
    id: "english-day",
    category: "Events",
    date: "May 15, 2024",
    title: "Annual English Day Celebrates Literature & Oratory",
    summary:
      "Students took to the stage for drama, poetry recitals, and spirited debates during this year's English Day.",
    content:
      "Organized by the English Language Society, the Annual English Day brought together students from junior and senior sections for an afternoon of stage performances and competitions.",
  },
];

const events: EventItem[] = [
  {
    id: "ptm",
    day: "24",
    month: "JUN",
    title: "Parents & Teachers Meeting",
    time: "9:00 AM – 1:00 PM",
    location: "Main Hall & Classrooms",
    category: "Academic",
  },
  {
    id: "sports-meet",
    day: "05",
    month: "JUL",
    title: "Annual Inter-House Sports Meet",
    time: "8:00 AM onwards",
    location: "College Grounds",
    category: "Sports",
  },
  {
    id: "talent-showcase",
    day: "18",
    month: "JUL",
    title: "Student Talent Showcase",
    time: "2:00 PM – 5:00 PM",
    location: "Lumbini Theater",
    category: "Cultural",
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
  const [activeArticle, setActiveArticle] = useState<NewsItem | null>(null);

  const filteredUpdates = updates.filter((item) => {
    const matchesCategory =
      selectedCategory === "All" || item.category === selectedCategory;
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="min-h-screen bg-gray-50 text-[#020617] font-sans">
      {/* Clean Page Banner */}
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

          {/* News Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredUpdates.map((item) => (
              <article
                key={item.id}
                onClick={() => setActiveArticle(item)}
                className="cursor-pointer bg-white rounded-xl p-6 border border-gray-200 border-l-4 border-l-[#F6BE00] shadow-sm hover:shadow-md transition flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-[#020617] text-[#F6BE00]">
                      {item.category}
                    </span>
                    <span className="text-xs font-semibold text-gray-500">
                      {item.date}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#020617] mb-2 group-hover:text-[#800000] transition">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-5">
                    {item.summary}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#020617]">
                  Read Full Story <ArrowRight size={15} />
                </span>
              </article>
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
            {events.map((event) => (
              <div
                key={event.id}
                className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:border-[#F6BE00] transition flex items-start gap-4"
              >
                <div className="w-16 shrink-0 rounded-lg bg-[#020617] text-white text-center py-3 border-b-4 border-[#F6BE00]">
                  <div className="text-xl font-extrabold leading-none">
                    {event.day}
                  </div>
                  <div className="text-[10px] font-bold tracking-widest text-[#F6BE00] mt-1">
                    {event.month}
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
                      {event.time}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <MapPin size={13} className="text-[#800000] shrink-0" />
                      {event.location}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Article Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border-t-4 border-[#F6BE00]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded bg-[#020617] text-[#F6BE00]">
                {activeArticle.category}
              </span>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="text-gray-400 hover:text-[#020617]"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#800000] mb-2">
              <Calendar size={14} />
              {activeArticle.date}
            </div>
            <h3 className="text-2xl font-bold text-[#020617] mb-4">
              {activeArticle.title}
            </h3>
            <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
              {activeArticle.content}
            </p>
          </div>
        </div>
      )}
    </main>
  );
}