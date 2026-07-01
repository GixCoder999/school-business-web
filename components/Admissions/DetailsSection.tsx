export default function DetailsSection() {
    const divGridClassName = 'flex flex-col p-8 gap-8 border-1 border-gray-200'
    const inputClass = 'w-full h-14 bg-white text-black p-2 rounded-md'

    const dateItems = [
        {
            title: 'Admissions Open',
            date: '1st November 2026',
        },
        {
            title: 'Last date for application',
            date: '31st March 2026',
        },
        {
            title: 'Display of List of Selected Students',
            date: '31st March 2026',
        },
        {
            title: 'Display of List of Waiting Students',
            date: '31st March 2026',
        },
        {
            title: 'Final Selection List',
            date: '24th April 2026',
        }
    ]


    const docsList = [
        "Birth Certificate (Original + Copy)",
        "Passport size photographs (child & parents)",
        "Previous school report card (if applicable)",
        "Transfer Certificate (if applicable)",
        "Address Proof",
        "Medical Fitness Certificate"
    ]

    return (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4 px-4 py-8">
            <div className={`${divGridClassName}`}>
                <h1 className="text-xl font-bold text-navy-800">ELIGIBILITY CRITERIA</h1>
                <span className="text-2xl font-bold text-black">{`Age Criteria (as on 31st March 2026)`}</span>

                <table className="border-collapse text-left w-2/3">
                    <thead className="bg-blue-100">
                        <tr>
                            <th className="border border-gray-400 p-2">Grade</th>
                            <th className="border border-gray-400 p-2">Age (Years)</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td className="border border-gray-400 p-2">Pre-KG</td>
                            <td className="border border-gray-400 p-2">2-3</td>
                        </tr>
                        <tr>
                            <td className="border border-gray-400 p-2">LKG</td>
                            <td className="border border-gray-400 p-2">3-4</td>
                        </tr>
                        <tr>
                            <td className="border border-gray-400 p-2">UKG</td>
                            <td className="border border-gray-400 p-2">4-5</td>
                        </tr>
                        <tr>
                            <td className="border border-gray-400 p-2">{`Primary (1st - 5th)`}</td>
                            <td className="border border-gray-400 p-2">9-10</td>
                        </tr>
                        <tr>
                            <td className="border border-gray-400 p-2">{`Middle (6th - 8th)`}</td>
                            <td className="border border-gray-400 p-2">12-13</td>
                        </tr>
                        <tr>
                            <td className="border border-gray-400 p-2">{`High (9th - 10th)`}</td>
                            <td className="border border-gray-400 p-2">13-14</td>
                        </tr>
                        <tr>
                            <td className="border border-gray-400 p-2">{`Higher Secondary (11th - 12th)`}</td>
                            <td className="border border-gray-400 p-2">14-15</td>
                        </tr>
                    </tbody>
                </table>
                <div className="bi bi-mortarboard absolute text-[20rem] left-1/5 text-gray-400 opacity-20"></div>
                <p className="text-sm text-black">Age criteria varies as per government norms *</p>
            </div>
            <div className={`${divGridClassName}`}>
                <h1 className="text-xl font-bold text-navy-800">IMPORTANT DATES</h1>
                {
                    dateItems.map((item, index) => (
                        <div key={index} className="flex items-center justify-between border-1 rounded-lg pr-2">
                            <div className="flex gap-2 items-center">
                                <i className="bi bi-calendar4-week px-4 py-2 text-md rounded-md bg-[#03245e] text-white"></i>
                                <span className="text-md font-bold">{item.title}</span>
                            </div>
                            <p className="text-md text-blue-800 font-medium">{item.date}</p>
                        </div>
                    ))
                }
            </div>
            <div className={`${divGridClassName}`}>
                <h1 className="text-xl font-bold text-navy-800">REQUIRED DOCUMENTS</h1>
                <span className="text-md font-bold text-black">Please keep the following documents ready</span>

                <div className="flex flex-col gap-2">
                    {
                        docsList.map((doc, idx) => {
                            return (
                                <span key={idx} className="flex gap-4 text-gray-700">
                                    <i className="bi bi-check-circle-fill text-md text-green-600"></i>
                                    {doc}
                                </span>
                            )
                        })
                    }
                </div>
                <a className="button button--small button--transparent self-start" href="">
                    Download Document List
                    <i className="bi bi-download"></i>
                </a>
            </div>
            <div className={`gap-2 ${divGridClassName} bg-gradient-to-br from-[#02204f] to-[#061638] rounded-xl`}>
                <h1 className="text-md font-bold text-white">APPLY NOW</h1>
                <span className="text-xl font-bold text-white">{"Begin Your Child's Journey"}</span>
                <form action="" method="post" className="flex flex-col gap-4">
                    <div className="flex flex-row gap-4">
                        <div className="flex flex-1 flex-col gap-2">
                            <input type="text" className={inputClass} placeholder="Parent Name" required />
                            <input type="email" className={inputClass} placeholder="Email Address" required />
                            <input type="text" className={inputClass} placeholder="Your City" required />
                        </div>
                        <div className="flex flex-1 flex-col gap-2">
                            <input type="tel" className={inputClass} placeholder="Contact Number" required />
                            <select name="grade" id="" className={`w-full ${inputClass}`} required>
                                <option value="">Select Grade</option>
                                <option value="">Pre-Nursery</option>
                                <option value="">Nursery</option>
                                <option value="">LKG</option>
                                <option value="">UKG</option>
                                <option value="">1st</option>
                                <option value="">2nd</option>
                                <option value="">3rd</option>
                                <option value="">4th</option>
                                <option value="">5th</option>
                                <option value="">6th</option>
                                <option value="">7th</option>
                                <option value="">8th</option>
                                <option value="">9th</option>
                                <option value="">10th</option>
                                <option value="">11th</option>
                                <option value="">12th</option>
                            </select>
                            <textarea name="message" id="" className={inputClass} placeholder='Message'></textarea>
                        </div>
                    </div>
                    <div className="flex flex-row gap-2 items-center justify-center">
                        <input type="checkbox" className="w-4 h-4" required />
                        <span className="text-white text-sm">
                            I agree to the <a href="#" className="text-yellow-400">Terms & Conditions</a> and <a href="#" className="text-yellow-400">Privacy Policy</a>
                        </span>
                    </div>
                    <button type="submit" className="button button--small button--gold button--hero">Submit Application</button>
                </form>
            </div>
        </section >
    )
}    