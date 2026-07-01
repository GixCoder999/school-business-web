export default function AdmissionProcess() {
    const steps = [
        {
            name: "Enquiry / Apply",
            detail: "Fill out the online inquiry form or visit the school admission office",
            icon: "ui-checks",
            color: "text-purple-700",
            bg: "bg-purple-100"
        },
        {
            name: "Document Submission",
            detail: "Submit the required documents for verification",
            icon: "file-earmark-text",
            color: "text-blue-700",
            bg: "bg-blue-100"
        },
        {
            name: "Interaction / Assesment",
            detail: "Student interaction or asssesment (if applicable) with our academic team",
            icon: "people",
            color: "text-yellow-700",
            bg: "bg-yellow-100"
        },
        {
            name: "Admission Confirmation",
            detail: "Recieve admission confirmation and fee details upon selection",
            icon: "person-check",
            color: "text-green-700",
            bg: "bg-green-100"
        },
        {
            name: "Fee payment & enrollment",
            detail: "Complete your fee payment to secure your childs enrollment",
            icon: "mortarboard-fill",
            color: "text-blue-700",
            bg: "bg-blue-100"
        },
    ]

    return (
        <section className="flex gap-2 p-8 flex-wrap">
            <div className="adm-left">
                <p className="text-xl text-navy-400 font-bold ">Admission Process</p>
                <span className="text-black text-3xl font-bold border-b-4 border-yellow-400 py-4">Sim</span>
                <span className="text-black text-3xl font-bold">
                    ple Steps to Enroll
                </span>
                <p className="text-gray-800 py-8">
                    Our admission process is transparent,simple and designed
                    to make your experience hassle-free
                </p>
            </div>
            <div className="flex items-center px-32 opacity-90">
                <i className="bi bi-mortarboard text-9xl"></i>
            </div>
            <div className="adm-right flex flex-col md:flex-row gap-8 md:gap-2 items-center">
                {
                    steps.map((step, idx) => {
                        return (
                            <div key={idx}
                                className="flex flex-col gap-2 items-center p-2 md:w-1/5 lg:w-1/5 h-40"
                            >
                                <i className={`bi bi-${step.icon} ${step.bg} ${step.color} 
                                    flex items-center justify-center rounded-full p-4 w-15 
                                    h-20 text-xl font-bold`}
                                ></i>
                                <div className="flex flex-col text-center gap-2">
                                    <p className={`${step.color}`}>{`Step ${idx + 1}`}</p>
                                    <span className="text-sm font-bold">{step.name}</span>
                                    <p className="text-sm ">{step.detail}</p>
                                </div>
                            </div>
                        )
                    })
                }
            </div>
        </section>
    )
}