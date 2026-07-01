"use client";
import { useState } from "react";

const highlightColorMap: Record<string, { bg: string; text: string }> = {
    "blue": { bg: "bg-blue-100", text: "text-blue-700" },
    "yellow": { bg: "bg-amber-100", text: "text-amber-600" },
    "green": { bg: "bg-emerald-100", text: "text-emerald-700" },
    "purple": { bg: "bg-purple-100", text: "text-purple-700" },
};

const programs = [
    {
        id: "early-years",
        label: "Early Years",
        grade: "Pre-Primary to Grade II",
        icon: "person-fill",
        description: "We focus on building a strong foundation through play-based learning, curiosity and communication to help young learners grow with confidence.",
        bullets: [
            "Play-based and experiential learning",
            "Language and early literacy development",
            "Motor skills and sensory activities",
            "Social and emotional growth",
        ],
        image: "/early-years.png",
    },
    {
        id: "primary",
        label: "Primary School",
        grade: "Grade III to V",
        icon: "person",
        description: "Our primary program builds core academic skills in literacy, numeracy and science while fostering creativity, teamwork and a love for learning.",
        bullets: [
            "Strong foundation in core subjects",
            "Project-based and collaborative learning",
            "Value education and character building",
            "Co-curricular activities and sports",
        ],
        image: "/primary-school.png",
    },
    {
        id: "middle",
        label: "Middle School",
        grade: "Grade VI to VIII",
        icon: "building",
        description: "Middle school bridges junior and senior academics, introducing deeper subject knowledge, critical reasoning and leadership opportunities.",
        bullets: [
            "Advanced subject-specific instruction",
            "Science labs and practical learning",
            "Leadership and communication skills",
            "Research and analytical thinking",
        ],
        image: "/middle-school.png",
    },
    {
        id: "secondary",
        label: "Secondary School",
        grade: "Grade IX to X",
        icon: "journal-text",
        description: "Students are prepared for board examinations with focused academics, concept clarity and exam strategies aligned to national standards.",
        bullets: [
            "Board exam preparation and guidance",
            "Competitive exam readiness",
            "Counselling and career orientation",
            "Digital tools and smart learning",
        ],
        image: "/secondary-school.png",
    },
    {
        id: "senior",
        label: "Senior Secondary",
        grade: "Grade XI to XII",
        icon: "mortarboard",
        description: "Students choose Science, Commerce or Humanities and receive specialized mentoring to succeed in boards, entrance exams and beyond.",
        bullets: [
            "Science, Commerce and Humanities streams",
            "Expert faculty and personalized mentoring",
            "University and career counselling",
            "Research projects and presentations",
        ],
        image: "/senior-secondary.png",
    },
];

const highlights = [
    { icon: "book-half", color: "blue", label: "Well-structured Curriculum", detail: "Aligned with NEP 2020 & global standards" },
    { icon: "person-workspace", color: "yellow", label: "Qualified Faculty", detail: "Experienced and passionate educators" },
    { icon: "rocket-takeoff", color: "green", label: "Modern Learning", detail: "Smart classrooms and digital resources" },
    { icon: "trophy", color: "purple", label: "Excellent Results", detail: "Consistent academic achievements" },
];

export default function AcademicPrograms() {
    const [activeIdx, setActiveIdx] = useState(0);
    const active = programs[activeIdx];

    return (
        <section className="acad-programs">
            <div className="container">
                {/* Heading */}
                <div className="acad-programs__header">
                    <h2>Our Academic Programs</h2>
                    <div className="acad-programs__accent">
                        <span className="accent-line" />
                        <span className="accent-dot" />
                        <span className="accent-line" />
                    </div>
                </div>

                <div className="acad-programs__body">
                    {/* ── Sidebar tabs ── */}
                    <aside className="acad-sidebar">
                        {programs.map((prog, idx) => (
                            <button
                                key={prog.id}
                                onClick={() => setActiveIdx(idx)}
                                className={`program-tab ${idx === activeIdx ? "program-tab--active" : ""}`}
                            >
                                <span className="program-tab__icon">
                                    <i className={`bi bi-${prog.icon}`} />
                                </span>
                                <span className="program-tab__body">
                                    <strong>{prog.label}</strong>
                                    <small>{prog.grade}</small>
                                </span>
                                {idx === activeIdx && (
                                    <i className="bi bi-chevron-right program-tab__arrow" />
                                )}
                            </button>
                        ))}
                    </aside>

                    {/* ── Main content ── */}
                    <div className="acad-content" key={active.id}>
                        <div className="acad-content__info">
                            <h3>{active.label}</h3>
                            <p className="acad-content__grade">{active.grade}</p>
                            <p className="acad-content__desc">{active.description}</p>
                            <ul className="acad-bullets">
                                {active.bullets.map((b, i) => (
                                    <li key={i}>
                                        <i className="bi bi-check-circle-fill" />
                                        {b}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="acad-content__image">
                            <img src={active.image} alt={active.label} />
                        </div>
                    </div>

                    {/* ── Academic Highlights ── */}
                    <aside className="acad-highlights">
                        <h4>Academic Highlights</h4>
                        {highlights.map((h, i) => (
                            <div key={i} className="highlight-item">
                                <span className={`highlight-item__icon ${highlightColorMap[h.color].bg} ${highlightColorMap[h.color].text}`}>
                                    <i className={`bi bi-${h.icon}`} />
                                </span>
                                <div>
                                    <strong>{h.label}</strong>
                                    <p>{h.detail}</p>
                                </div>
                            </div>
                        ))}
                    </aside>
                </div>
            </div>
        </section>
    );
}
