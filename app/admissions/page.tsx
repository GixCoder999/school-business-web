import Hero from "@/components/Admissions/Hero"
import AdmissionProcess from "@/components/Admissions/AdmissionProcess"
import DetailsSection from "@/components/Admissions/DetailsSection"
import FAQSection from "@/components/FAQSection"
import CallToAction from "@/components/Admissions/CallToAction"
import { FloatingActions } from "@/components/FloatingActions"

export default function Admissions() {
    return (
        <main className="page-shell">
            <Hero />
            <AdmissionProcess />
            <DetailsSection />
            <FAQSection />
            <CallToAction />
            <FloatingActions />
        </main>
    )
}