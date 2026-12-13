"use client";
import React, { useEffect, useState } from "react";

interface AnnounceProps {
  id: number;
  title: string;
  addedTime: string;
  onClick: () => void;
}

const AnnounceCard = ({ title, addedTime, id, onClick }: AnnounceProps) => (
  <div
    onClick={onClick}
    className="bg-[#f3f4f6] border-l-4 border-[#020617] hover:bg-[#020617] hover:text-white transition-colors duration-300 rounded-r-lg p-4 mt-3 shadow-sm group"
  >
    <span className="text-xs font-semibold text-gray-500 group-hover:text-gray-200 uppercase tracking-wider">
      {addedTime}
    </span>
    <p className="font-sans font-medium mt-1">{title}</p>
  </div>
);
interface Notice {
  id: number;
  title: string;
  description: string;
  addedTime: string;
  resourceUrl: string;
}

const Details = () => {
  const [notices, setNotices] = useState<Notice[] | null>(null);
  const [selectedNotice, setSelectedNotice] = useState<Notice | null>(null);

  useEffect(() => {
    const fetchNotices = async () => {
      try {
        const response = await fetch("http://localhost:4000/api/notices");
        if (!response.ok)
          throw new Error(`Http ${response.status} ${response.statusText}`);
        const data = await response.json();
        const list = Array.isArray(data) ? data : data.notices;
        setNotices(Array.isArray(list) ? list : []);
      } catch (error) {
        console.error("Error fetching notices:", error);
        setNotices([]);
      }
    };
    fetchNotices();
  }, []);

  const formatDate = (isoDate: string) =>
    new Date(isoDate).toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    });

  console.log("notices:", notices);
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-10 gap-8 w-full p-5 max-w-7xl mx-auto">
        {/* Notices Section */}
        <div className="md:col-span-4">
          <h1 className="text-2xl font-bold text-[#020617] border-b-2 border-[#020617] pb-2 uppercase tracking-tight mb-6">
            Latest Notices
          </h1>
          <div className="flex flex-col">
            {notices?.map((notice) => (
              <AnnounceCard
                key={notice.id}
                id={notice.id}
                title={notice.title}
                addedTime={formatDate(notice.addedTime)}
                onClick={() => setSelectedNotice(notice)}
              />
            ))}
          </div>
        </div>

        {/* Location Section */}
        <div className="md:col-span-6">
          <h1 className="text-2xl font-bold text-[#020617] border-b-2 border-[#020617] pb-2 uppercase tracking-tight mb-6">
            Find Us
          </h1>
          <div className="rounded-lg overflow-hidden shadow-md border border-gray-200">
            <iframe
              title="Lumbini College Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.963471015697!2d79.87321687587483!3d6.894982618733235!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae2598379051793%3A0x6b63d6f734493393!2sLumbini%20College!5e0!3m2!1sen!2slk!4v1700000000000!5m2!1sen!2slk"
              width="100%"
              height="350"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
            ></iframe>
          </div>
          <div className="mt-4 text-gray-700">
            <p className="font-bold">Lumbini College</p>
            <p className="text-sm">Havelock Road, Colombo 05, Sri Lanka.</p>
          </div>
        </div>
      </div>

      {selectedNotice && (
        <div
          onClick={() => setSelectedNotice(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden border animate-in fade-in zoom-in-95 duration-200"
          >
            {/* Header */}
            <div className="bg-[#020617] px-6 py-4 flex items-start justify-between gap-4 border-b-4 border-[#F6BE00]">
              <div>
                <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#F6BE00] mb-1">
                  {formatDate(selectedNotice.addedTime)}
                </span>
                <h2 className="text-lg font-bold text-white leading-snug">
                  {selectedNotice.title}
                </h2>
              </div>
              <button
                onClick={() => setSelectedNotice(null)}
                aria-label="Close modal"
                className="text-gray-400 hover:text-white transition-colors text-xl leading-none p-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Body */}
            <div className="p-6 max-h-[60vh] overflow-y-auto space-y-4">
              {selectedNotice.description ? (
                <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-line">
                  {selectedNotice.description}
                </p>
              ) : (
                <p className="text-gray-400 text-sm italic">
                  No additional details provided for this notice.
                </p>
              )}
            </div>

            {/* Footer */}
            <div className="bg-gray-50 px-6 py-4 flex items-center justify-end gap-3 border-t border-gray-100">
              {selectedNotice.resourceUrl && (
                <a
                  href={selectedNotice.resourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#020617] text-[#F6BE00] hover:bg-[#020617]/90 text-sm font-semibold px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
                >
                  View Attachment <span>→</span>
                </a>
              )}
              <button
                onClick={() => setSelectedNotice(null)}
                className="bg-gray-200 text-gray-800 hover:bg-gray-300 text-sm font-semibold px-4 py-2 rounded-lg transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Details;
