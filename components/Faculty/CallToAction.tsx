import Link from 'next/link';

export default function CallToAction() {
    return (
        <section className="mx-auto px-4 sm:px-6 my-20">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl flex items-center justify-between min-h-[250px] bg-[#081d42] bg-cover bg-center" style={{ backgroundImage: "url('/hero-image.png')" }}>
                {/* Overlay */}
                <div className="absolute inset-0 bg-[#081d42]/90"></div>

                {/* Content */}
                <div className="relative z-10 p-10 md:p-14 w-full flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="max-w-2xl text-center md:text-left">
                        <h2 className="text-3xl font-bold text-white mb-4">
                            Great teachers create great futures.
                        </h2>
                        <p className="text-blue-100 text-lg">
                            {"Our dedicated faculty is committed to nurturing potential and building tomorrow's leaders."}
                        </p>
                    </div>

                    <div className="flex-shrink-0">
                        <Link href="/admissions" className="button button--hero button--small !bg-transparent border border-white text-white hover:bg-white hover:text-[#081d42] transition-colors inline-flex items-center gap-2 rounded-full px-8 py-3 font-semibold">
                            Apply for Admission <i className="bi bi-arrow-right-circle"></i>
                        </Link>
                    </div>
                </div>

                {/* Decorative Watermark on the right */}
                <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/4 opacity-10 pointer-events-none hidden md:block">
                    <i className="bi bi-book text-[200px] text-white"></i>
                </div>
            </div>
        </section>
    );
}
