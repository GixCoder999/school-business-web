import BreadCrumb from "../BreadCrumb"

export default function Hero() {
    return (
        <div className="acd-hero flex flex-col gap-2 px-8 py-24">
            <BreadCrumb items={[
                { label: "Home", href: "/" },
                { label: "Academics", href: "/academics" }
            ]} />
            <h1 className="text-white font-bold">
                Academics
            </h1>
            <h2 className="text-xl text-white font-bold">Excellence in education is our commitment</h2>
            <p className='text-md text-white py-2'>
                We offer a well-structured curriculum designed to develope critical thinking,<br />and
                a lifelong love for learning.
            </p>
        </div>
    )
}