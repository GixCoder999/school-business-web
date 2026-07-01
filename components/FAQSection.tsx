"use client";

import { useState } from 'react';
import Link from 'next/link';

const faqs = [
    {
        question: "What is the age criteria for admission?",
        answer: "Age criteria varies for each grade. Please refer to the eligibility section above for detailed information."
    },
    {
        question: "Is there any entrance test for admission?",
        answer: "Yes, students applying for Grade 1 and above must clear a basic interaction and assessment test."
    },
    {
        question: "Can I visit the school before applying?",
        answer: "Absolutely! We encourage parents to take a campus tour. Please contact our admissions desk to schedule a visit."
    },
    {
        question: "What is the mode of fee payment?",
        answer: "Fees can be paid online via our parent portal, through bank transfer, or via cheque at the school accounts office."
    },
    {
        question: "Is transportation facility available?",
        answer: "Yes, we provide safe and secure transportation covering most parts of the city. Routes and charges can be obtained from the transport office."
    }
];

export default function FAQSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const toggleFaq = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="container mx-auto px-4 sm:px-6 py-16 max-w-7xl">
            <div className="text-center mb-12">
                <h2 className="text-2xl md:text-3xl font-bold text-[#081d42] uppercase tracking-wide">
                    Frequently Asked Questions
                </h2>
            </div>

            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
                {/* Left side: FAQ List */}
                <div className="w-full lg:w-3/5 flex flex-col gap-4">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className={`border rounded-lg overflow-hidden transition-all duration-300 ${openIndex === index ? 'bg-[#f4f7fd] border-blue-200 shadow-sm' : 'bg-white border-gray-200'}`}
                        >
                            <button
                                onClick={() => toggleFaq(index)}
                                className="w-full text-left px-6 py-4 flex items-center justify-between focus:outline-none group"
                            >
                                <div className="flex items-center gap-4">
                                    <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors ${openIndex === index ? 'bg-[#081d42] text-white' : 'bg-gray-200 text-gray-500 group-hover:bg-[#081d42] group-hover:text-white'}`}>
                                        <i className="bi bi-check text-sm font-bold"></i>
                                    </div>
                                    <span className={`font-semibold ${openIndex === index ? 'text-[#081d42]' : 'text-gray-700'}`}>
                                        {faq.question}
                                    </span>
                                </div>
                                <div className="flex-shrink-0 text-gray-400">
                                    {openIndex === index ? (
                                        <i className="bi bi-dash text-xl font-bold"></i>
                                    ) : (
                                        <i className="bi bi-plus text-xl font-bold"></i>
                                    )}
                                </div>
                            </button>

                            <div
                                className={`px-6 pb-5 pl-[3.25rem] text-gray-600 overflow-hidden transition-all duration-300 ${openIndex === index ? 'block' : 'hidden'}`}
                            >
                                <p className="text-[0.95rem] leading-relaxed">
                                    {faq.answer}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Right side: Contact Box */}
                <div className="w-full lg:w-2/5">
                    <div className="bg-[#f4f7fd] rounded-2xl p-8 h-full flex flex-col justify-center border border-blue-100">
                        <div className="flex items-center gap-6 mb-8">
                            <div className="w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0 text-[#7ba2ec]">
                                <i className="bi bi-headset text-[3rem]"></i>
                            </div>
                            <div>
                                <h3 className="text-[1.35rem] font-bold text-[#081d42] mb-1">Still Have Questions?</h3>
                                <p className="text-gray-600 text-[0.95rem]">Our admissions team is here to help you!</p>
                            </div>
                        </div>

                        <div className="space-y-4 mb-8 pl-2">
                            <div className="flex items-center gap-4 text-[#081d42]">
                                <i className="bi bi-telephone text-lg text-gray-500"></i>
                                <span className="font-semibold text-[0.95rem]">+91 98765 43210</span>
                            </div>
                            <div className="flex items-center gap-4 text-[#081d42]">
                                <i className="bi bi-envelope text-lg text-gray-500"></i>
                                <span className="font-semibold text-[0.95rem]">admissions@legends.edu.pk</span>
                            </div>
                            <div className="flex items-center gap-4 text-[#081d42]">
                                <i className="bi bi-clock text-lg text-gray-500"></i>
                                <span className="font-semibold text-[0.95rem]">Mon - Sat : 9:00 AM - 4:00 PM</span>
                            </div>
                        </div>

                        <Link href="#contact" className="button button--small button--hero button--navy w-full py-4 rounded-lg flex items-center justify-center gap-2 hover:shadow-lg transition-all text-[15px]">
                            Talk to Admissions Team <i className="bi bi-arrow-right-circle ml-1"></i>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}