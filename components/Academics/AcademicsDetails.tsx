const colorMap: Record<string, { bg: string; text: string }> = {
    "blue": { bg: "bg-blue-100", text: "text-blue-700" },
    "yellow": { bg: "bg-amber-100", text: "text-amber-600" },
    "green": { bg: "bg-emerald-100", text: "text-emerald-700" },
    "purple": { bg: "bg-purple-100", text: "text-purple-700" },
}

export default function AcademicDetails() {
    const cardsMeta = [
        {
            label: "Comprehensive Curriculum",
            detail: "Aligned with global standards to ensure academic excellence at entry level",
            color: "blue",
            icon: "book-half"
        },
        {
            label: "Experimental Learning",
            detail: "Practical learning experiences that strengthen concepts and life skills",
            color: "yellow",
            icon: "mortarboard"
        },
        {
            label: "Innovation & Critical Thinking",
            detail: "Encouraging creativity, problem-solving and independent-thinking",
            color: "green",
            icon: "lightbulb-fill"
        },
        {
            label: "Holistic Development",
            detail: "Balancing academics with co-curriculars, sports, arts and values",
            color: "purple",
            icon: "people"
        },
    ]

    return (
        <section className='flex gap-2 px-8 py-16 items-center justify-center'>
            <div className="abt-left flex flex-col gap-4 max-w-1/4">
                <h2 className='academic-h2 text-xl font-bold'>Building strong foundations for lifelong success</h2>
                <p>
                    Our Academic Programs are designed to challenge students, encourage curiosity
                    and prepare them to become future-ready global citizens.
                </p>
                <a className="button button--small button--hero button--navy w-fit cursor-pointer">
                    Curriculum Overview
                </a>
            </div>
            <div className="abt-right flex items-center justify-center flex-row">
                {
                    cardsMeta.map((card, idx) => {
                        return (
                            <div key={idx} className="acd-card flex flex-col items-center justify-center gap-4 w-1/4 h-[200px] px-4 py-8 border-1 border-gray-200">
                                <div className="acd-top flex gap-4">
                                    <span className={`flex items-center justify-center w-11 h-11 rounded-full shrink-0 ${colorMap[card.color].bg}`}>
                                        <i className={`bi bi-${card.icon} text-xl ${colorMap[card.color].text}`}></i>
                                    </span>
                                    <span className='text-md font-bold'>{card.label}</span>
                                </div>
                                <p className='text-sm'>{card.detail}</p>
                            </div>
                        )
                    })
                }
            </div>
        </section>
    )
}