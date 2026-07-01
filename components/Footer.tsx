import Link from 'next/link';
import { site } from '@/lib/site';

export default function Footer() {
    return (
        <footer className="bg-[#081d42] text-white pt-16 pb-8 mt-auto w-full border-[#14356f]">
            <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 xl:gap-8 max-w-7xl">
                {/* Brand & Tagline */}
                <div className="flex flex-col gap-6 lg:pr-4">
                    <div className="brand flex items-center gap-3">
                        <div className="brand__crest">
                            <span>E</span>
                        </div>
                        <div className="brand__text">
                            <span className="font-bold text-xl text-white">{site.shortName}</span>
                            <span className="font-bold text-sm text-white">INTERNATIONAL SCHOOL</span>
                            <span className="brand__tag">{site.tagline}</span>
                        </div>
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-[1.1rem] font-bold mb-6 text-white pb-2 border-b-2 border-white/10 inline-block">Quick Links</h3>
                    <ul className="space-y-3.5">
                        {['About Us', 'Academics', 'Admissions', 'Faculty', 'Contact Us'].map((link) => (
                            <li key={link}>
                                <Link href={`/${link.toLowerCase().replace(' ', '-')}`} className="text-white/70 hover:text-[#f6c04f] transition-colors flex items-center gap-2.5 text-[0.95rem] font-medium group">
                                    <i className="bi bi-chevron-right text-[10px] text-white/40 group-hover:text-[#f6c04f]"></i> {link}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Important Links */}
                <div>
                    <h3 className="text-[1.1rem] font-bold mb-6 text-white pb-2 border-b-2 border-white/10 inline-block">Important Links</h3>
                    <ul className="space-y-3.5">
                        {['Downloads', 'Parent Portal', 'Student Portal', 'Careers', 'Privacy Policy'].map((link) => (
                            <li key={link}>
                                <Link href={`/${link.toLowerCase().replace(' ', '-')}`} className="text-white/70 hover:text-[#f6c04f] transition-colors flex items-center gap-2.5 text-[0.95rem] font-medium group">
                                    <i className="bi bi-chevron-right text-[10px] text-white/40 group-hover:text-[#f6c04f]"></i> {link}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Contact Us */}
                <div>
                    <h3 className="text-[1.1rem] font-bold mb-6 text-white pb-2 border-b-2 border-white/10 inline-block">Contact Us</h3>
                    <ul className="space-y-4.5 text-[0.95rem] text-white/80 font-medium">
                        <li className="flex items-start gap-3">
                            <i className="bi bi-geo-alt text-[#f6c04f] mt-1 text-lg"></i>
                            <span className="leading-relaxed">123 Gulberg Avenue,<br />Knowledge City, Lahore - 54000</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <i className="bi bi-telephone text-[#f6c04f] text-lg"></i>
                            <span>{site.contact.phone}</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <i className="bi bi-envelope text-[#f6c04f] text-lg"></i>
                            <span>{site.contact.email}</span>
                        </li>
                    </ul>

                    <div className="flex gap-3.5 py-4">
                        <Link href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#f6c04f] hover:border-[#f6c04f] hover:text-[#081d42] transition-all text-white/80 shadow-sm">
                            <i className="bi bi-facebook"></i>
                        </Link>
                        <Link href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#f6c04f] hover:border-[#f6c04f] hover:text-[#081d42] transition-all text-white/80 shadow-sm">
                            <i className="bi bi-instagram"></i>
                        </Link>
                        <Link href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#f6c04f] hover:border-[#f6c04f] hover:text-[#081d42] transition-all text-white/80 shadow-sm">
                            <i className="bi bi-youtube"></i>
                        </Link>
                        <Link href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#f6c04f] hover:border-[#f6c04f] hover:text-[#081d42] transition-all text-white/80 shadow-sm">
                            <i className="bi bi-linkedin"></i>
                        </Link>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="container mx-auto px-6 max-w-7xl mt-16 pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-[0.85rem] text-white/50 font-medium">
                <p>© 2025 {site.name}. All Rights Reserved.</p>
                <p className="mt-4 md:mt-0 flex items-center gap-1.5">
                    Designed with <i className="bi bi-heart-fill text-red-500"></i> for Excellence
                </p>
            </div>
        </footer>
    );
}
