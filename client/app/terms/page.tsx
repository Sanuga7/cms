import React from "react";
import Link from "next/link";
import { FileText, Mail, Phone, MapPin } from "lucide-react";

const terms = [
  {
    title: "1. Acceptance of Terms",
    content:
      "By accessing and using the official website of Lumbini College, Colombo 05, you agree to comply with and be bound by these Terms of Use. If you do not agree with any part of these terms, please discontinue use of the website.",
  },
  {
    title: "2. Intellectual Property",
    content:
      "All content published on this website—including the Lumbini College crest, text, photographs, event coverage, graphics, and layout—is the property of Lumbini College or used with permission. Content may not be reproduced, redistributed, or used for commercial purposes without prior written consent from the college administration.",
  },
  {
    title: "3. Acceptable Use",
    content:
      "You agree to use this website solely for lawful, informational, and school-related purposes. You must not attempt to gain unauthorized access to the administrative portal, disrupt website operations, or submit false or misleading information through any contact or booking forms.",
  },
  {
    title: "4. Accuracy of Information",
    content:
      "While Lumbini College strives to keep notices, academic schedules, sports results, and event dates accurate and up to date, official announcements issued directly by the school administration take precedence in the event of any discrepancy.",
  },
  {
    title: "5. External Links",
    content:
      "This website may contain links to external platforms, such as social media pages or embedded maps. Lumbini College is not responsible for the content, availability, or privacy practices of external websites.",
  },
  {
    title: "6. Changes to Terms",
    content:
      "Lumbini College reserves the right to revise these Terms of Use at any time without prior notice. Continued use of the website following any changes constitutes acceptance of the updated terms.",
  },
];

export default function TermsOfUsePage() {
  return (
    <main className="min-h-screen bg-gray-50 text-[#020617] font-sans">
      {/* Header */}
      <header className="bg-[#020617] text-white border-b-4 border-[#F6BE00]">
        <div className="max-w-5xl mx-auto px-6 py-16">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#F6BE00] mb-3">
            <FileText size={16} />
            <span>Legal &amp; Governance</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Terms of Use
          </h1>
          <p className="mt-4 max-w-2xl text-gray-300 text-sm sm:text-base leading-relaxed">
            Guidelines and conditions governing access to the official Lumbini
            College website and digital resources.
          </p>
          <p className="mt-4 text-xs text-gray-400">
            Last Updated: {new Date().getFullYear()}
          </p>
        </div>
      </header>

      {/* Content */}
      <section className="max-w-5xl mx-auto px-6 py-14 space-y-6">
        {terms.map((item) => (
          <div
            key={item.title}
            className="bg-white rounded-xl p-6 sm:p-8 border border-gray-200 border-l-4 border-l-[#020617] shadow-sm"
          >
            <h2 className="text-xl font-bold text-[#020617] mb-3">
              {item.title}
            </h2>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              {item.content}
            </p>
          </div>
        ))}

        {/* Contact Box */}
        <div className="bg-[#020617] text-white rounded-2xl p-8 mt-10">
          <h2 className="text-lg font-bold text-[#F6BE00] uppercase tracking-wider mb-3">
            Contact Administration
          </h2>
          <p className="text-gray-300 text-sm leading-relaxed mb-5">
            For permissions, official clarifications, or questions regarding
            these terms, please reach out to Lumbini College:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-gray-300">
            <div className="flex items-center gap-2.5">
              <MapPin size={16} className="text-[#F6BE00] shrink-0" />
              <span>Havelock Road, Colombo 05</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone size={16} className="text-[#F6BE00] shrink-0" />
              <span>+94 11 258 2110</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail size={16} className="text-[#F6BE00] shrink-0" />
              <span>info@lumbinicollege.lk</span>
            </div>
          </div>
          <div className="mt-6 pt-5 border-t border-gray-800 flex items-center justify-between text-xs text-gray-400">
            <span>Lumbini College, Colombo 05</span>
            <Link href="/privacy" className="text-[#F6BE00] hover:underline font-semibold">
              Read Privacy Policy →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}