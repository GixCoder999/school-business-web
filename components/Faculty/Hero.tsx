import BreadCrumb from "../BreadCrumb";

export default function Hero() {
    return (
        <section className="relative flex flex-col justify-center min-h-[500px] px-8 py-24 bg-cover bg-center" style={{ backgroundImage: "url('/faculty-hero.png')" }}>
            <div className="absolute inset-0 bg-gradient-to-r from-[#02183b] via-[#02183b]/80 to-transparent"></div>
            
            <div className="relative z-10 container mx-auto text-white">
                <BreadCrumb items={[
                    { label: "Home", href: "/" },
                    { label: "Faculty", href: "/faculty" }
                ]} />
                
                <h1 className="text-5xl font-bold mt-8 mb-4">Our Faculty</h1>
                <div className="w-16 h-1 bg-yellow-400 mb-6"></div>
                
                <h2 className="text-2xl font-semibold mb-4">Experienced. Passionate. Dedicated.</h2>
                <p className="max-w-xl text-gray-200 mb-10 leading-relaxed">
                    Our faculty members are the heart of The LEGENDS. They inspire
                    curiosity, encourage growth and empower every student to
                    achieve their best.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-8 max-w-2xl">
                    <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-full border border-gray-400 flex items-center justify-center shrink-0">
                            <i className="bi bi-person-badge text-xl text-white"></i>
                        </div>
                        <div>
                            <h3 className="font-semibold text-lg mb-1">Qualified & Experienced</h3>
                            <p className="text-sm text-gray-300">Well-qualified educators with years of teaching excellence.</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-full border border-gray-400 flex items-center justify-center shrink-0">
                            <i className="bi bi-people text-xl text-white"></i>
                        </div>
                        <div>
                            <h3 className="font-semibold text-lg mb-1">Student-Centered Approach</h3>
                            <p className="text-sm text-gray-300">Focused on individual growth and holistic development.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
