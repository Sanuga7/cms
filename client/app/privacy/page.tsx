import React from "react";
import Link from "next/link";
import { ShieldCheck, Mail, Phone, MapPin } from "lucide-react";

const sections = [
  {
    title: "1. Information We Collect",
    content:
      "When you visit the official Lumbini College website, we may collect basic non-personal information such as browser type, device information, and pages visited to improve site performance. If you submit inquiries, event registrations, or booking requests (such as for Lumbini Theater), we collect only the details you voluntarily provide—such as your name, email address, and phone number.",
  },
  {
    title: "2. How We Use Information",
    content:
      "Information collected is used strictly for official school communication, responding to parent, student, and alumni inquiries, managing event or theater requests, and maintaining the security and reliability of our website.",
  },
  {
    title: "3. Student Privacy & Photography",
    content:
      "Lumbini College is committed to protecting the privacy and safety of our students. Photographs and achievements published in our News, Sports, Societies, and Gallery sections celebrate official school activities. If a parent or guardian wishes to request the removal of a specific student image, please contact the school administration directly.",
  },
  {
    title: "4. Cookies & Third-Party Services",
    content:
      "Our website may use essential cookies to ensure smooth navigation and embeds third-party services such as Google Maps to help visitors locate our campus. These third-party providers operate under their own privacy policies.",
  },
  {
    title: "5. Data Security & Retention",
    content:
      "We take reasonable administrative and technical measures to protect any information submitted through our platform against unauthorized access, alteration, or disclosure. We do not sell, rent, or trade personal information to third parties.",
  },
  {
    title: "6. Updates to This Policy",
    content:
      "Lumbini College may update this Privacy Policy periodically to reflect changes in our website features or school guidelines. Any revisions will be posted on this page with an updated effective date.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-gray-50 text-[#020617] font-sans">
      {/* Header */}
      <header className="bg-[#020617] text-white border-b-4 border-[#F6BE00]">
        <div className="max-w-5xl mx-auto px-6 py-16">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#F6BE00] mb-3">
            <ShieldCheck size={16} />
            <span>Legal &amp; Governance</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Privacy Policy
          </h1>
          <p className="mt-4 max-w-2xl text-gray-300 text-sm sm:text-base leading-relaxed">
            How Lumbini College, Colombo 05 collects, uses, and safeguards
            information across our official website.
          </p>
          <p className="mt-4 text-xs text-gray-400">
            Last Updated: {new Date().getFullYear()}
          </p>
        </div>
      </header>

      {/* Content */}
      <section className="max-w-5xl mx-auto px-6 py-14 space-y-6">
        {sections.map((section) => (
          <div
            key={section.title}
            className="bg-white rounded-xl p-6 sm:p-8 border border-gray-200 border-l-4 border-l-[#F6BE00] shadow-sm"
          >
            <h2 className="text-xl font-bold text-[#020617] mb-3">
              {section.title}
            </h2>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              {section.content}
            </p>
          </div>
        ))}

        {/* Contact Box */}
        <div className="bg-[#020617] text-white rounded-2xl p-8 mt-10">
          <h2 className="text-lg font-bold text-[#F6BE00] uppercase tracking-wider mb-3">
            Privacy Inquiries
          </h2>
          <p className="text-gray-300 text-sm leading-relaxed mb-5">
            If you have questions about this Privacy Policy or wish to request
            an update or removal of content, please contact the school office:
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
            <span>Lumbini College Administration</span>
            <Link href="/terms" className="text-[#F6BE00] hover:underline font-semibold">
              Read Terms of Use →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}