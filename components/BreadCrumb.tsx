import Link from "next/link"

type BreadCrumbItem = {
    label: string,
    href: string
}

export default function BreadCrumb({
    items = [
        {label:"Home", href:"/"},
        {label:"Academics", href:"/academics"}
    ]
}:{
    items?: BreadCrumbItem[]
}) {

    return (
        <nav className="breadcrumb-container">
            <ol className="nav-list flex items-center gap-2 text-sm"> 
                {
                    items.map((item,idx)=>{
                        const isLast = idx===items.length-1
                        return (
                         <li key={`${item.label + idx}`} className="flex items-center gap-2">
                            {
                                isLast ? (
                                    <span aria-current="page" className="font-bold text-yellow-400">
                                        {item.label}
                                    </span>
                                ) : (
                                    <Link 
                                        href={item.href}
                                        className="text-white font-bold hover:text-yellow-400"
                                    >
                                        {item.label}
                                    </Link>
                                )
                            }
                            {
                                !isLast && (
                                    <span className="text-gray-400 font-bold">{">"}</span>
                                ) 
                            }
                         </li>   
                        )
                })}
            </ol>
        </nav>
    );
}