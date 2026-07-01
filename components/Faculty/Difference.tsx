export default function Difference() {
    const features = [
        {
            title: "Continuous Learning",
            desc: "Regular workshops and training to stay updated with modern teaching methods.",
            icon: "bi-book",
            color: "bg-blue-600"
        },
        {
            title: "Personalized Attention",
            desc: "Small class sizes to ensure each student receives individual guidance.",
            icon: "bi-person-check",
            color: "bg-emerald-600"
        },
        {
            title: "Mentorship & Care",
            desc: "Mentoring students beyond academics for their overall well-being and growth.",
            icon: "bi-heart",
            color: "bg-purple-600"
        },
        {
            title: "Technology Enabled",
            desc: "Using smart tools and digital resources for engaging and effective learning.",
            icon: "bi-laptop",
            color: "bg-orange-500"
        },
        {
            title: "Values & Ethics",
            desc: "Instilling strong moral values, discipline and respect in every student.",
            icon: "bi-star",
            color: "bg-pink-500"
        }
    ];

    return (
        <section className="bg-[#f8f9fc] py-20 border-t border-gray-100">
            <div className="container-faculty mx-auto px-4 sm:px-6 text-center">
                <h2 className="text-[#1a56db] font-bold text-sm tracking-wider uppercase mb-12">
                    WHY OUR FACULTY MAKES A DIFFERENCE
                </h2>

                <div className="flex flex-wrap justify-center gap-8">
                    {features.map((feature, idx) => (
                        <div key={idx} className="flex flex-col items-center text-center w-full sm:w-[calc(50%-2rem)] md:w-[calc(33%-2rem)] lg:w-[calc(20%-2rem)]">
                            <div className={`w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl mb-4 shadow-lg ${feature.color}`}>
                                <i className={`bi ${feature.icon}`}></i>
                            </div>
                            <h3 className="font-bold text-[#02183b] text-base mb-2">{feature.title}</h3>
                            <p className="text-gray-500 text-xs leading-relaxed max-w-[200px]">
                                {feature.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
