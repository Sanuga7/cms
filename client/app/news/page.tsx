"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Calendar,
  Clock,
  MapPin,
  Search,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

interface NewsCategory {
  id: number;
  name: string;
}

interface NewsItem {
  id: number;
  categoryId: number;
  newsCategory?: { name: string };
  addedTime: string;
  title: string;
  description: string;
  image?: { path: string } | null;
}

interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

interface EventItem {
  id: number;
  eventDate: string;
  title: string;
  location: string;
  category: string;
  description: string;
}

export default function NewsPage() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [events, setEvents] = useState<EventItem[]>([]);
  const [categories, setCategories] = useState<NewsCategory[]>([
    { id: 0, name: "All" },
  ]);
  const [selectedCategory, setSelectedCategory] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [page, setPage] = useState<number>(1);
  const [pagination, setPagination] = useState<PaginationMeta>({
    page: 1,
    limit: 6,
    total: 0,
    totalPages: 1,
  });
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchNews = async () => {
      setLoading(true);
      try {
        const baseUrl =
          process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:4000";

        const params = new URLSearchParams({
          page: String(page),
          limit: "6",
        });

        if (selectedCategory !== 0) {
          params.set("categoryId", String(selectedCategory));
        }
        if (searchQuery.trim()) {
          params.set("search", searchQuery.trim());
        }

        const res = await fetch(
          `${baseUrl}/api/getNews?${params.toString()}`
        );
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);

        const data = await res.json();
        setNews(data.news ?? []);
        setEvents(data.events ?? []);

        const fetchedCategories: NewsCategory[] = data.newsCategories ?? [];
        setCategories([{ id: 0, name: "All" }, ...fetchedCategories]);

        if (data.pagination) {
          setPagination(data.pagination);
        }
      } catch (error) {
        console.error("Failed to fetch news:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, [page, selectedCategory, searchQuery]);

  const handleCategoryChange = (categoryId: number) => {
    setSelectedCategory(categoryId);
    setPage(1);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setPage(1);
  };

  return (
    <main className="min-h-screen bg-gray-50 text-[#020617] font-sans">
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

      <div className="max-w-7xl mx-auto px-6 py-14 space-y-20">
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
                onChange={(e) => handleSearchChange(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-300 bg-white text-sm focus:outline-none focus:border-[#020617]"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => handleCategoryChange(category.id)}
                className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition cursor-pointer ${
                  selectedCategory === category.id
                    ? "bg-[#020617] text-[#F6BE00]"
                    : "bg-white text-gray-700 border border-gray-200 hover:border-[#020617]"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="py-16 text-center text-gray-500 font-medium">
              Loading news...
            </div>
          ) : news.length === 0 ? (
            <div className="py-16 text-center bg-white rounded-xl border border-dashed border-gray-300 text-gray-500 font-medium">
              No news articles found.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {news.map((item) => (
                <Link
                  key={item.id}
                  href={`/news/${item.id}`}
                  className="bg-white rounded-xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-md hover:border-[#F6BE00] transition flex flex-col justify-between group"
                >
                  <div>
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
                      {item.newsCategory?.name && (
                        <span className="absolute top-3 left-3 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-[#020617]/90 text-[#F6BE00]">
                          {item.newsCategory.name}
                        </span>
                      )}
                    </div>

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
          )}

          {pagination.totalPages > 1 && (
            <div className="mt-10 flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                disabled={page === 1}
                className="inline-flex items-center gap-1 px-4 py-2 rounded-lg border border-gray-300 bg-white text-sm font-semibold text-[#020617] hover:border-[#020617] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition"
              >
                <ChevronLeft size={16} /> Prev
              </button>

              {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map(
                (pageNum) => (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => setPage(pageNum)}
                    className={`w-10 h-10 rounded-lg text-sm font-bold transition cursor-pointer ${
                      page === pageNum
                        ? "bg-[#020617] text-[#F6BE00]"
                        : "bg-white border border-gray-300 text-gray-700 hover:border-[#020617]"
                    }`}
                  >
                    {pageNum}
                  </button>
                )
              )}

              <button
                type="button"
                onClick={() =>
                  setPage((prev) => Math.min(pagination.totalPages, prev + 1))
                }
                disabled={page >= pagination.totalPages}
                className="inline-flex items-center gap-1 px-4 py-2 rounded-lg border border-gray-300 bg-white text-sm font-semibold text-[#020617] hover:border-[#020617] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition"
              >
                Next <ChevronRight size={16} />
              </button>
            </div>
          )}
        </section>

        <section className="pt-10 border-t border-gray-200">
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-widest text-[#800000] mb-1">
              Save the Date
            </p>
            <h2 className="text-3xl font-bold text-[#020617]">
              Upcoming Events
            </h2>
          </div>

          {events.length === 0 ? (
            <div className="py-10 text-center bg-white rounded-xl border border-dashed border-gray-300 text-gray-500 text-sm font-medium">
              No upcoming events scheduled.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {events.map((event) => {
                const dateObj = new Date(event.eventDate);
                const day = dateObj.toLocaleDateString("en-US", {
                  day: "2-digit",
                });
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
          )}
        </section>
      </div>
    </main>
  );
}