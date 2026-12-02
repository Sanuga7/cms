"use client";
import React, { useState } from "react";
import {
  Theater,
  Calendar,
  Clock,
  MapPin,
  Phone,
  Mail,
  Sparkles,
  Users,
  Music,
  CheckCircle2,
} from "lucide-react";

interface ShowItem {
  id: string;
  day: string;
  month: string;
  title: string;
  category: string;
  time: string;
  organizer: string;
}

const upcomingShows: ShowItem[] = [
  {
    id: "annual-drama",
    day: "15",
    month: "AUG",
    title: "Annual Inter-School Stage Drama Festival",
    category: "Stage Drama",
    time: "3:30 PM & 6:30 PM",
    organizer: "Lumbini College Drama Society",
  },
  {
    id: "classical-evening",
    day: "28",
    month: "AUG",
    title: "Evening of Eastern & Western Music",
    category: "Concert",
    time: "6:00 PM onwards",
    organizer: "Lumbini College Music & Bands",
  },
  {
    id: "prize-giving",
    day: "12",
    month: "SEP",
    title: "Annual Prize Giving Ceremony",
    category: "College Event",
    time: "9:00 AM – 12:30 PM",
    organizer: "Lumbini College Administration",
  },
];

const venueHighlights = [
  {
    icon: Theater,
    title: "Historic Stage (Est. 1952)",
    description:
      "A cornerstone of Sri Lankan stage drama for over seven decades, hosting iconic Sinhala theatre productions and school performances.",
  },
  {
    icon: Music,
    title: "Drama, Music & Dance",
    description:
      "Designed for stage plays, classical recitals, cultural festivals, debates, and formal college ceremonies.",
  },
  {
    icon: Users,
    title: "Community & Public Bookings",
    description:
      "Available for school functions, alumni events, and approved external theatre productions and cultural showcases.",
  },
  {
    icon: MapPin,
    title: "Central Colombo 05",
    description:
      "Conveniently situated at Skelton Gardens, Havelock Town, easily accessible from across Colombo.",
  },
];

export default function TheaterPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    eventDate: "",
    eventType: "Stage Drama",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-gray-50 text-[#020617] font-sans">
      {/* Hero Banner */}
      <header className="bg-[#020617] text-white border-b-4 border-[#F6BE00]">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#F6BE00] mb-3">
            <Sparkles size={15} />
            <span>Est. 1952 • Havelock Town, Colombo 05</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
            Lumbini Theater
          </h1>
          <p className="mt-5 max-w-2xl text-gray-300 text-base md:text-lg leading-relaxed">
            One of Sri Lanka&apos;s most iconic performing arts venues—celebrating
            over seven decades of Sinhala stage drama, music, and cultural
            excellence at Lumbini College.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#booking"
              className="px-6 py-3 rounded-lg bg-[#F6BE00] text-[#020617] font-bold text-sm uppercase tracking-wider hover:bg-yellow-400 transition"
            >
              Booking Inquiry
            </a>
            <a
              href="#schedule"
              className="px-6 py-3 rounded-lg border border-gray-600 text-white font-bold text-sm uppercase tracking-wider hover:border-[#F6BE00] hover:text-[#F6BE00] transition"
            >
              Upcoming Shows
            </a>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-16 space-y-20">
        {/* Heritage & Significance */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-bold uppercase tracking-widest text-[#800000]">
              A Cultural Landmark
            </p>
            <h2 className="text-3xl font-bold text-[#020617] border-b-4 border-[#F6BE00] inline-block pb-1">
              The Heart of Sinhala Theatre
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Built in 1952, Lumbini Theater holds a distinguished place in the
              history of Sri Lankan performing arts. Following the modern
              revival of Sinhala drama pioneered by legends such as Prof.
              Ediriweera Sarachchandra and Henry Jayasena, the hall became one
              of Colombo&apos;s premier stages for serious theatre and artistic
              expression.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Today, it continues to serve both Lumbini College&apos;s vibrant
              student community and the wider Sri Lankan arts scene—hosting
              inter-school drama festivals, concerts, prize-givings, and public
              stage productions.
            </p>
          </div>

          <div className="lg:col-span-5 bg-[#020617] text-white rounded-2xl p-8 border-t-4 border-[#F6BE00] shadow-xl">
            <h3 className="text-lg font-bold text-[#F6BE00] uppercase tracking-wider mb-6">
              Venue At A Glance
            </h3>
            <dl className="space-y-4 text-sm">
              <div className="flex justify-between border-b border-gray-800 pb-3">
                <dt className="text-gray-400">Established</dt>
                <dd className="font-bold">1952</dd>
              </div>
              <div className="flex justify-between border-b border-gray-800 pb-3">
                <dt className="text-gray-400">Location</dt>
                <dd className="font-bold text-right">
                  Skelton Gardens, Colombo 05
                </dd>
              </div>
              <div className="flex justify-between border-b border-gray-800 pb-3">
                <dt className="text-gray-400">Primary Use</dt>
                <dd className="font-bold text-right">
                  Drama, Concerts &amp; Ceremonies
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-400">Managed By</dt>
                <dd className="font-bold text-right">Lumbini College</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Venue Highlights Grid */}
        <section>
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-widest text-[#800000] mb-1">
              Facilities &amp; Experience
            </p>
            <h2 className="text-3xl font-bold text-[#020617]">
              Why Lumbini Theater
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {venueHighlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:border-[#F6BE00] transition"
                >
                  <div className="w-11 h-11 rounded-lg bg-[#020617] text-[#F6BE00] flex items-center justify-center mb-4">
                    <Icon size={22} />
                  </div>
                  <h3 className="text-base font-bold text-[#020617] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Upcoming Shows */}
        <section id="schedule" className="pt-4">
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-widest text-[#800000] mb-1">
              On Stage Soon
            </p>
            <h2 className="text-3xl font-bold text-[#020617]">
              Upcoming Shows &amp; Events
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {upcomingShows.map((show) => (
              <div
                key={show.id}
                className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:border-[#F6BE00] transition flex items-start gap-4"
              >
                <div className="w-16 shrink-0 rounded-lg bg-[#020617] text-white text-center py-3 border-b-4 border-[#F6BE00]">
                  <div className="text-xl font-extrabold leading-none">
                    {show.day}
                  </div>
                  <div className="text-[10px] font-bold tracking-widest text-[#F6BE00] mt-1">
                    {show.month}
                  </div>
                </div>

                <div className="min-w-0">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#800000]">
                    {show.category}
                  </span>
                  <h3 className="text-base font-bold text-[#020617] mt-0.5 mb-2">
                    {show.title}
                  </h3>
                  <p className="text-xs text-gray-500 mb-2">{show.organizer}</p>
                  <p className="flex items-center gap-1.5 text-xs font-medium text-gray-700">
                    <Clock size={13} className="text-[#800000] shrink-0" />
                    {show.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Booking Inquiry Section */}
        <section
          id="booking"
          className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12"
        >
          {/* Left Info Panel */}
          <div className="lg:col-span-5 bg-[#020617] text-white p-8 md:p-10 flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#F6BE00] mb-2">
                Reservations
              </p>
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                Book Lumbini Theater
              </h2>
              <p className="text-gray-300 text-sm leading-relaxed mb-8">
                Planning a stage production, cultural showcase, or institutional
                ceremony? Send us your preferred date and event details, and the
                theater management office will get back to you.
              </p>
            </div>

            <div className="space-y-4 text-sm text-gray-300">
              <div className="flex items-center gap-3">
                <MapPin size={18} className="text-[#F6BE00] shrink-0" />
                <span>Skelton Gardens, Havelock Town, Colombo 05</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} className="text-[#F6BE00] shrink-0" />
                <span>+94 11 258 2110</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={18} className="text-[#F6BE00] shrink-0" />
                <span>info@lumbinicollege.lk</span>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7 p-8 md:p-10">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-10">
                <CheckCircle2 size={48} className="text-[#006400] mb-4" />
                <h3 className="text-2xl font-bold text-[#020617] mb-2">
                  Inquiry Received
                </h3>
                <p className="text-gray-600 text-sm max-w-md mb-6">
                  Thank you, {formData.name}. Your booking inquiry for{" "}
                  <span className="font-semibold text-[#020617]">
                    {formData.eventType}
                  </span>{" "}
                  has been noted. Our office will contact you shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      name: "",
                      email: "",
                      phone: "",
                      eventDate: "",
                      eventType: "Stage Drama",
                      message: "",
                    });
                  }}
                  className="px-5 py-2.5 rounded-lg bg-[#020617] text-[#F6BE00] text-xs font-bold uppercase tracking-wider hover:opacity-90 transition"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                      Full Name / Organization
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="Your name or group"
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:border-[#020617]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="you@example.com"
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:border-[#020617]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      placeholder="+94 7X XXX XXXX"
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:border-[#020617]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                      Preferred Date
                    </label>
                    <div className="relative">
                      <Calendar
                        size={15}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                      />
                      <input
                        type="date"
                        required
                        value={formData.eventDate}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            eventDate: e.target.value,
                          })
                        }
                        className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:border-[#020617]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                      Event Type
                    </label>
                    <select
                      value={formData.eventType}
                      onChange={(e) =>
                        setFormData({ ...formData, eventType: e.target.value })
                      }
                      className="w-full px-3 py-2.5 rounded-lg border border-gray-300 text-sm bg-white focus:outline-none focus:border-[#020617]"
                    >
                      <option>Stage Drama</option>
                      <option>Musical Concert</option>
                      <option>School / Alumni Event</option>
                      <option>Seminar / Ceremony</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                    Event Details
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Share expected audience size, rehearsal needs, or timing..."
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:border-[#020617]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3 rounded-lg bg-[#020617] text-[#F6BE00] font-bold text-sm uppercase tracking-wider hover:bg-gray-900 transition"
                >
                  Send Booking Inquiry
                </button>
              </form>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}