"use client";

import { faHouse } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Vision from "../components/vision";
import Mission from "../components/mission";
import Principal from "../components/principal";
import Prefects from "../components/prefects";
import OBA from "../components/oba";

const Breadcrumb = ({ active }: { active: string }) => (
  <nav className="flex" aria-label="Breadcrumb">
    <ol className="inline-flex items-center space-x-1 md:space-x-2 rtl:space-x-reverse">
      <li className="inline-flex items-center">
        <a href="/" className="inline-flex items-center text-sm font-medium text-gray-600 hover:text-[#F6BE00]">
          <FontAwesomeIcon className="me-2" icon={faHouse} />
          Home
        </a>
      </li>
      <li>
        <div className="flex items-center space-x-1.5">
          <svg className="w-3 h-3 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m9 5 7 7-7 7" />
          </svg>
          <span className="text-sm font-medium text-gray-600">About</span>
        </div>
      </li>
      <li aria-current="page">
        <div className="flex items-center space-x-1.5">
          <svg className="w-3 h-3 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m9 5 7 7-7 7" />
          </svg>
          <span className="text-sm font-bold text-[#020617]">{active}</span>
        </div>
      </li>
    </ol>
  </nav>
);

const List = ({ title, isActive, onClick }: { title: string; isActive: boolean; onClick: () => void }) => (
  <div 
    onClick={onClick}
    className={`cursor-pointer border-l-4 p-4 mt-3 rounded-r-lg shadow-sm transition-all duration-300 ${
      isActive 
      ? "bg-[#020617] border-[#F6BE00] text-white" 
      : "bg-[#f3f4f6] border-[#020617] hover:bg-gray-200 text-gray-800"
    }`}
  >
    <p className="font-sans font-medium">{title}</p>
  </div>
);

const names = ["Vision", "Mission", "Principal", "Prefects Guild", "OBA"];

function AboutContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [active, setActive] = useState("Vision");
  const section = searchParams.get("section");

  useEffect(() => {
    if (section && names.includes(section)) {
      setActive(section);
    }
  }, [section]);

  const handleSelection = (name: string) => {
    setActive(name);
    router.push(`/about?section=${name}`, { scroll: false });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <Breadcrumb active={active} />
      
      <h1 className="text-3xl font-bold mb-6 mt-8">About Us</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="flex flex-col">
          {names.map((name) => (
            <List
              key={name}
              title={name}
              isActive={active === name}
              onClick={() => handleSelection(name)}
            />
          ))}
        </div>

        <div className="md:col-span-2 p-6 bg-white border border-gray-100 rounded-lg shadow-sm">
          <h2 className="text-2xl font-bold text-[#020617] mb-4">{active === "OBA" ? "The Old Boys' Association " : active}</h2>
          <div className="text-gray-600 leading-relaxed">
            {active === "Vision" && (
              <Vision />
            )}
            {active === "Mission" && (
              <Mission/>  
            )}
            {active === "Principal" && (
              <Principal />
            )}
            {active === "Prefects Guild" && (
              <Prefects/>
            )}
            {active === "OBA" && (
              <OBA/>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AboutPage() {
  return (
    <Suspense fallback={<div className="flex justify-center p-20">Loading...</div>}>
      <AboutContent />
    </Suspense>
  );
}