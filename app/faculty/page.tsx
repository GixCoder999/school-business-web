import Hero from "@/components/Faculty/Hero"
import Stats from "@/components/Faculty/Stats"
import Directory from "@/components/Faculty/Directory"
import Difference from "@/components/Faculty/Difference"
import CallToAction from "@/components/Faculty/CallToAction"
import { FloatingActions } from "@/components/FloatingActions"

export default function FacultyPage() {
    return (
        <main className="page-shell">
            <Hero />
            <Stats />
            <Directory />
            <Difference />
            <CallToAction />
            <FloatingActions />
        </main>
    )
}
