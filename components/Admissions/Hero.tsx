import BreadCrumb from "../BreadCrumb"
import { site } from "@/lib/site"

export default function Hero() {
    return (
        <section className="adm-hero flex flex-col gap-4 px-8 py-24">
            <BreadCrumb items={[
                { label: "Home", href: "/" },
                { label: "Admissions", href: "/admissions" }
            ]} />
            <h1 className="text-5xl text-white font-bold">
                Admission Open
                <br />
                <span className="text-4xl text-yellow-400">2026 - 27</span>
            </h1>
            <p className='text-md text-white py-2'>
                {"Bring your child's journey of growth, learning and"}
                <br />excellence with {site.name}
            </p>
            <div className="adm-btns flex gap-4">
                <a className="button button--gold button--hero button--small" href="">
                    Apply Online <i className="bi bi-arrow-right"></i>
                </a>
                <a className="button button--ghost button--hero button--small" href="">
                    Download Prospectus <i className="bi bi-download"></i>
                </a>
            </div>
        </section>
    )
}