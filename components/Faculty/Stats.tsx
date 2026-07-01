export default function Stats() {
    const stats = [
        { value: "85+", label: "Qualified Faculty", icon: "bi-people" },
        { value: "20+", label: "Years Average Experience", icon: "bi-clock-history" },
        { value: "15:1", label: "Student Teacher Ratio", icon: "bi-person-video3" },
        { value: "100%", label: "Regular Training & Development", icon: "bi-easel" },
        { value: "25+", label: "Subject Specializations", icon: "bi-book" },
        { value: "5+", label: "Faculty Awards & Recognitions", icon: "bi-trophy" },
    ];

    return (
        <section className="container-faculty px-4 sm:px-6 relative z-20 -mt-16 mb-20">
            <div className="bg-white rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] py-8 px-4">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 text-center divide-x divide-gray-100">
                    {stats.map((stat, idx) => (
                        <div key={idx} className="flex flex-col items-center px-4">
                            <i className={`${stat.icon} text-3xl text-[#1a56db] mb-3`}></i>
                            <h3 className="text-3xl font-bold text-[#02183b] mb-2">{stat.value}</h3>
                            <p className="text-sm font-semibold text-gray-600 leading-snug">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
