"use client";

import { useState } from "react";

const facultyList = [
    { name: "Mrs. Ayesha Khan", role: "Principal", qual: "M.A., B.Ed.", exp: "20+ Years Experience", dept: "Management", image: "/faculty/ayesha-khan.jpg" },
    { name: "Mr. Tariq Mahmood", role: "Vice Principal", qual: "M.Sc., B.Ed.", exp: "18+ Years Experience", dept: "Management", image: "/faculty/tariq-mahmood.jpg" },
    { name: "Mrs. Fatima Ali", role: "Head - Academics", qual: "M.Sc., B.Ed.", exp: "16+ Years Experience", dept: "Management", image: "/faculty/fatima-ali.jpg" },
    { name: "Mr. Bilal Ahmed", role: "Head - Senior Section", qual: "M.A., B.Ed.", exp: "15+ Years Experience", dept: "Secondary & Senior Secondary", image: "/faculty/bilal-ahmed.jpg" },
    { name: "Mrs. Sana Qureshi", role: "Pre-Primary Coordinator", qual: "B.A., NTT", exp: "12+ Years Experience", dept: "Pre-Primary", image: "/faculty/sana-qureshi.jpg" },
    { name: "Mr. Usman Raza", role: "Mathematics", qual: "M.Sc., B.Ed.", exp: "10+ Years Experience", dept: "Middle School" },
    { name: "Mrs. Hira Naveed", role: "English", qual: "M.A., B.Ed.", exp: "9+ Years Experience", dept: "Primary" },
    { name: "Mr. Kamran Shah", role: "Physics", qual: "M.Sc., B.Ed.", exp: "11+ Years Experience", dept: "Secondary & Senior Secondary" },
    { name: "Mrs. Zainab Siddiqui", role: "Chemistry", qual: "M.Sc., B.Ed.", exp: "8+ Years Experience", dept: "Secondary & Senior Secondary" },
    { name: "Mr. Omar Farooq", role: "Physical Education", qual: "B.P.Ed., M.P.Ed.", exp: "10+ Years Experience", dept: "Primary" }
];

const departments = ["All Faculty", "Management", "Pre-Primary", "Primary", "Middle School", "Secondary & Senior Secondary"];

export default function Directory() {
    const [activeTab, setActiveTab] = useState("All Faculty");

    const filteredFaculty = activeTab === "All Faculty" 
        ? facultyList 
        : facultyList.filter(f => f.dept === activeTab);

    return (
        <section className="container mx-auto px-4 sm:px-6 py-16 text-center">
            <h4 className="text-[#1a56db] font-semibold tracking-wider text-sm mb-2 uppercase">Experts Who Inspire</h4>
            <h2 className="text-4xl font-bold text-[#02183b] mb-10">Meet Our Faculty</h2>
            
            {/* Tabs */}
            <div className="flex flex-wrap justify-center gap-3 mb-12">
                {departments.map((dept) => (
                    <button
                        key={dept}
                        onClick={() => setActiveTab(dept)}
                        className={`px-6 py-2 rounded-full font-medium text-sm transition-colors border ${
                            activeTab === dept 
                            ? "bg-[#02183b] text-white border-[#02183b]" 
                            : "bg-white text-gray-600 border-gray-200 hover:border-[#1a56db] hover:text-[#1a56db]"
                        }`}
                    >
                        {dept}
                    </button>
                ))}
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 text-left">
                {filteredFaculty.map((faculty, idx) => (
                    <div key={idx} className="bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow group flex flex-col">
                        <div className="relative aspect-square w-full bg-gray-100">
                            {/* Using specific images if available, else fallback to UI Avatars */}
                            <img 
                                src={faculty.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(faculty.name)}&background=e5e7eb&color=6b7280&size=400&font-size=0.33`} 
                                alt={faculty.name}
                                className="w-full h-full object-cover mix-blend-multiply group-hover:scale-105 transition-transform duration-300"
                            />
                        </div>
                        <div className="p-5 flex-grow flex flex-col">
                            <h3 className="font-bold text-[#02183b] text-lg leading-tight mb-1">{faculty.name}</h3>
                            <p className="text-[#1a56db] font-medium text-sm mb-3">{faculty.role}</p>
                            
                            <p className="text-gray-500 text-xs mb-1">{faculty.qual}</p>
                            <p className="text-gray-500 text-xs mb-4 flex-grow">{faculty.exp}</p>
                            
                            <button className="w-10 h-10 mx-auto rounded-full border border-gray-200 flex items-center justify-center text-[#1a56db] hover:bg-[#1a56db] hover:text-white transition-colors">
                                <i className="bi bi-envelope"></i>
                            </button>
                        </div>
                    </div>
                ))}
            </div>
            
            {/* View More Button */}
            <div className="mt-12">
                <button className="button button--hero button--small bg-[#02183b] text-white px-8 py-3 rounded-full font-semibold inline-flex items-center gap-2 hover:bg-[#032356] transition-colors">
                    View More Faculty <i className="bi bi-arrow-right-circle"></i>
                </button>
            </div>
        </section>
    );
}
