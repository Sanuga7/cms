"use client";
import React, { useEffect, useState } from "react";

interface NewsCardProps {
  category: string;
  date: string;
  title: string;
  image?: string;
}

const NewsCard = ({ category, date, title, image }: NewsCardProps) => (
  <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-gray-100 group">
    <div className="relative h-40 w-full bg-gray-200 overflow-hidden">
      <img
        src={image || "/no-result.jpg"}
        alt={title}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      />
      <span className="absolute top-3 left-3 bg-[#F6BE00] text-[#020617] text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">
        {category}
      </span>
    </div>
    <div className="p-4">
      <p className="text-[#006400] text-xs font-semibold mb-1 uppercase tracking-wide">
        {date}
      </p>
      <h3 className="text-[#020617] font-bold text-base leading-tight mb-3 line-clamp-2">
        {title}
      </h3>
      <button className="text-sm font-bold text-gray-600 group-hover:text-[#020617] transition-colors flex items-center gap-1">
        Read More{" "}
        <span className="group-hover:translate-x-1 transition-transform">→</span>
      </button>
    </div>
  </div>
);

interface NewsItem {
  id: number;
  title: string;
  description: string;
  imageId: number | null;
  addedTime: string;
  image: { path: string } | null;
}

interface NewsResponse {
  general: NewsItem[];
  students: NewsItem[];
  sports: NewsItem[];
  societies: NewsItem[];
}

const formatDate = (isoDate: string) =>
  new Date(isoDate).toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });

const NewsDisplay = () => {
  const [newsData, setNewsData] = useState<NewsResponse>({
    general: [],
    students: [],
    sports: [],
    societies: [],
  });

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await fetch("http://localhost:4000/api/news");
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data: NewsResponse = await res.json();
        setNewsData(data);
      } catch (err) {
        console.error("Failed to fetch news:", err);
      }
    };

    fetchNews();
  }, []);

  const sections: {
    id: number;
    title: string;
    category: string;
    key: keyof NewsResponse;
  }[] = [
    { id: 1, title: "School News", category: "General", key: "general" },
    { id: 2, title: "Student News", category: "Students", key: "students" },
    { id: 3, title: "Sports News", category: "Sports", key: "sports" },
    { id: 4, title: "Society News", category: "Societies", key: "societies" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {sections.map((section) => {
          const items = newsData[section.key] ?? [];

          return (
            <div key={section.id} className="space-y-6">
              <h2 className="text-2xl font-bold text-[#020617] border-b-2 border-[#020617] pb-2 uppercase tracking-tight">
                {section.title}
              </h2>

              {items.length === 0 ? (
                <p className="text-sm text-gray-500 italic">
                  No {section.title.toLowerCase()} available yet.
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {items.map((item) => (
                    <NewsCard
                      key={item.id}
                      category={section.category}
                      date={formatDate(item.addedTime)}
                      title={item.title}
                      image={item.image?.path}
                    />
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default NewsDisplay;