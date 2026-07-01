import Link from 'next/link';

export default function CallToAction() {
    return (
        <section className="container mx-auto p-4 sm:px-6 mb-16">
            <div className="bg-[#081d42] text-white py-12 px-6 sm:px-12 lg:px-20 flex flex-col md:flex-row items-center justify-between w-full relative overflow-hidden rounded-2xl shadow-2xl border border-[#14356f]">
                {/* Background Glow */}
                <div className="absolute top-0 left-0 w-64 h-full bg-gradient-to-r from-yellow-500/10 to-transparent pointer-events-none"></div>

                <div className="flex flex-col md:flex-row items-center gap-8 z-10 w-full justify-between">
                    <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-6">
                        <div className="w-20 h-20 flex-shrink-0 flex items-center justify-center bg-gradient-to-br from-[#14356f] to-[#0a214d] border border-yellow-500/40 rounded-full shadow-[0_0_20px_rgba(234,179,8,0.25)]">
                            <i className="bi bi-trophy-fill text-4xl text-[#f6c04f]"></i>
                        </div>
                        <div className="flex flex-col justify-center h-full pt-1">
                            <h2 className="text-2xl md:text-3xl font-bold mb-2">
                                Give your child the best start for a brighter tomorrow.
                            </h2>
                            <p className="text-[#f6c04f] font-semibold text-lg">
                                Admissions Open for Academic Year 2025-26
                            </p>
                        </div>
                    </div>

                    <div className="flex-shrink-0 mt-6 md:mt-0">
                        <Link href="#apply" className="button button--hero button--small button--gold px-8 py-3.5 text-[15px] font-bold flex items-center gap-2 hover:-translate-y-1 transition-transform">
                            Apply Now <i className="bi bi-chevron-right text-sm"></i>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
