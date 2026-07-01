"use client"
import Hero from '@/components/Academics/Hero'
import AcademicDetails from '@/components/Academics/AcademicsDetails'
import AcademicPrograms from '@/components/Academics/AcademicPrograms'
import { FloatingActions } from '@/components/FloatingActions'

export default function Academics() {
    return (
        <main className='page-shell'>
            <Hero />
            <AcademicDetails />
            <AcademicPrograms />
            <FloatingActions />
        </main>
    )
}