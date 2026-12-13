"use client";
import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Calendar, User } from "lucide-react";

interface NewsDetail {
  id: number;
  title: string;
  category: string;
  description: string;
  addedTime: string;
  image?: { path: string } | null;
  admin?: { fname: string; lname: string };
}

export default function NewsDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [article, setArticle] = useState<NewsDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        const res = await fetch(`http://localhost:4000/api/news/${id}`);
        if (res.status === 404) {
          setNotFound(true);
          return;
        }
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setArticle(data.article ?? data);
      } catch (err) {
        console.error("Failed to fetch article:", err);
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchArticle();
  }, [id]);

  if (loading) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500 font-medium">Loading story...</p>
      </main>
    );
  }

  if (notFound || !article) {
    return (
      <main className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6 text-center">
        <h1 className="text-2xl font-bold text-[#020617] mb-2">
          Article Not Found
        </h1>
        <p className="text-gray-600 mb-6">
          This story may have been removed or the link is incorrect.
        </p>
        <Link
          href="/news"
          className="inline-flex items-center gap-2 bg-[#020617] text-[#F6BE00] px-5 py-2.5 rounded-lg text-sm font-bold"
        >
          <ArrowLeft size={16} /> Back to News &amp; Events
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 text-[#020617] font-sans pb-20">
      {/* Top Bar */}
      <div className="bg-[#020617] text-white border-b-4 border-[#F6BE00]">
        <div className="max-w-4xl mx-auto px-6 py-10">
          <Link
            href="/news"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F6BE00] hover:underline mb-6"
          >
            <ArrowLeft size={14} /> Back to News &amp; Events
          </Link>

          <div className="mb-3">
            <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded bg-[#F6BE00] text-[#020617]">
              {article.category}
            </span>
          </div>

          <h1 className="text-3xl md:text-4xl font-extrabold leading-tight">
            {article.title}
          </h1>

          <div className="flex flex-wrap items-center gap-5 mt-4 text-xs text-gray-300">
            <span className="flex items-center gap-1.5">
              <Calendar size={14} className="text-[#F6BE00]" />
              {new Date(article.addedTime).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </span>
            {article.admin && (
              <span className="flex items-center gap-1.5">
                <User size={14} className="text-[#F6BE00]" />
                {article.admin.fname} {article.admin.lname}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Article Body */}
      <article className="max-w-4xl mx-auto px-6 -mt-6">
        <div className="bg-white rounded-2xl shadow-md border border-gray-200 overflow-hidden">
          {article.image?.path && (
            <div className="w-full max-h-[450px] overflow-hidden bg-[#020617]">
              <img
                src={article.image.path}
                alt={article.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="p-6 sm:p-10">
            <p className="text-gray-700 text-base sm:text-lg leading-relaxed whitespace-pre-line">
              {article.description}
            </p>
          </div>
        </div>
      </article>
    </main>
  );
}